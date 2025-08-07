import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import postcss from 'rollup-plugin-postcss';
import { readFileSync } from 'fs';
import { globSync } from 'glob';

const isDev = process.env.NODE_ENV === 'development';
const buildType = process.env.BUILD_TYPE;

// Custom plugin to handle AMD define() calls
const amdToES6 = () => ({
  name: 'amd-to-es6',
  transform(code, id) {
    if (id.includes('node_modules')) return null;
    
    // Skip if it doesn't contain define
    if (!code.includes('define(')) return null;
    
    // Pattern 1: define([deps], function(params) {...})
    const defineWithDepsRegex = /define\(\s*\[([^\]]*)\]\s*,\s*function\s*\(([^)]*)\)\s*\{([\s\S]*)\}\s*\);\s*$/;
    const depsMatch = code.match(defineWithDepsRegex);
    
    // Pattern 2: define(function() {...}) - for i18n files
    const defineNoDepsRegex = /define\(\s*function\s*\(\s*\)\s*\{([\s\S]*)\}\s*\);\s*$/;
    const noDepsMatch = code.match(defineNoDepsRegex);
    
    if (depsMatch) {
      let deps = depsMatch[1].split(',').map(dep => dep.trim().replace(/['"]/g, ''));
      const params = depsMatch[2].split(',').map(param => param.trim()).filter(p => p);
      const body = depsMatch[3];
      
      // Handle define calls without deps (edge case)
      if (deps.length === 1 && deps[0] === '') deps.length = 0;
      
      let imports = '';
      let paramReplacements = {};
      
      deps.forEach((dep, index) => {
        const param = params[index];
        if (!param) return;
        
        if (dep === 'jquery') {
          imports += `import $ from 'jquery';\n`;
          paramReplacements[param] = '$';
        } else if (dep.startsWith('./')) {
          const varName = param;
          // Add .js suffix only if missing
          if (!dep.endsWith('.js')) dep += '.js';
          imports += `import ${varName} from '${dep}';\n`;
        } else if (dep === 'jquery-mousewheel') {
          imports += `import 'jquery-mousewheel';\n`;
        }
      });
      
      // Apply parameter replacements
      let transformedBody = body;
      for (const [oldParam, newParam] of Object.entries(paramReplacements)) {
        if (oldParam !== newParam) {
          const regex = new RegExp(`\\b${oldParam}\\b`, 'g');
          transformedBody = transformedBody.replace(regex, newParam);
        }
      }
      
      // Find the return statement and make it default export
      // Support missing semicolon on return line
      const returnMatch = transformedBody.match(/return\s+([^;]+);?\s*[\n}]?$/);
      if (returnMatch) {
        transformedBody = transformedBody.replace(/return\s+([^;]+);?\s*[\n}]?$/, `export default ${returnMatch[1]};`);
      } else {
        // If no return, export undefined
        transformedBody += '\nexport default undefined;';
      }
      
      return {
        code: `${imports}\n${transformedBody}`,
        map: null
      };
    } else if (noDepsMatch) {
      // Handle i18n files with no dependencies
      const body = noDepsMatch[1];
      
      // Find the return statement and make it default export
      // Look for return statement anywhere in the body (not just at the end)
      const returnMatch = body.match(/return\s+([^;]+(?:\{[\s\S]*?\}[^;]*)?);?\s*$/s);
      if (returnMatch) {
        const transformedBody = body.replace(/return\s+([^;]+(?:\{[\s\S]*?\}[^;]*)?);?\s*$/s, `export default ${returnMatch[1]};`);
        return {
          code: transformedBody,
          map: null
        };
      } else {
        // If no return, export undefined
        return {
          code: body + '\nexport default undefined;',
          map: null
        };
      }
    } else {
      // Log or warn when transform fails due to unexpected shape
      console.warn(`[amd-to-es6] Skipping unrecognised AMD format in ${id}`);
    }
    
    return null;
  }
});

// Read the wrapper files and process templates
const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
const wrapperStart = readFileSync('src/js/wrapper.start.js', 'utf8')
  .replace(/<%= package.version %>/g, packageJson.version);
const wrapperEnd = readFileSync('src/js/wrapper.end.js', 'utf8');
const bannerStart = readFileSync('src/js/banner.start.js', 'utf8');
const bannerEnd = readFileSync('src/js/banner.end.js', 'utf8');

const banner = `/*!
 * Select2 4.1.0-rc.0
 * https://select2.github.io
 *
 * Released under the MIT license
 * https://github.com/select2/select2/blob/master/LICENSE.md
 */`;

const minifiedBanner = '/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */';

// Get all i18n files
const i18nFiles = globSync('src/js/select2/i18n/*.js');

// Create i18n builds
const i18nBuilds = i18nFiles.map(file => {
  const name = file.replace('src/js/select2/i18n/', '').replace('.js', '');
  return {
    input: file,
    output: {
      file: `dist/js/i18n/${name}.js`,
      format: 'umd',
      name: `Select2I18n${name.replace(/[^a-zA-Z0-9]/g, '')}`,
      banner: minifiedBanner + bannerStart,
      footer: bannerEnd,
      globals: {
        jquery: 'jQuery'
      }
    },
    external: ['jquery'],
    plugins: [
      amdToES6(),
      resolve({
        preferBuiltins: false
      }),
      commonjs(),
      typescript({
        declaration: false,
        declarationMap: false
      })
    ]
  };
});

const allConfigs = [
  // Main UMD build (minimal - current includes array)
  {
    input: 'src/js/jquery.select2.js',
    output: [
      {
        file: 'dist/js/select2.js',
        format: 'iife',
        name: 'Select2',
        banner: wrapperStart + bannerStart,
        footer: bannerEnd + wrapperEnd,
        globals: {
          jquery: 'jQuery'
        }
      },
      {
        file: 'dist/js/select2.min.js',
        format: 'iife',
        name: 'Select2',
        banner: wrapperStart + bannerStart,
        footer: bannerEnd + wrapperEnd,
        globals: {
          jquery: 'jQuery'
        },
        plugins: [terser()]
      }
    ],
    external: ['jquery'],
    plugins: [
      amdToES6(),
      resolve({
        preferBuiltins: false
      }),
      commonjs(),
      typescript({
        declaration: false,
        declarationMap: false
      })
    ]
  },

  // Full UMD build (includes jQuery and full module set)
  {
    input: 'src/js/jquery.select2.full.js', // Use the full version entry
    output: [
      {
        file: 'dist/js/select2.full.js',
        format: 'iife',
        name: 'Select2',
        banner: wrapperStart + bannerStart,
        footer: bannerEnd + wrapperEnd,
        globals: {
          jquery: 'jQuery'
        }
      },
      {
        file: 'dist/js/select2.full.min.js',
        format: 'iife',
        name: 'Select2',
        banner: wrapperStart + bannerStart,
        footer: bannerEnd + wrapperEnd,
        globals: {
          jquery: 'jQuery'
        },
        plugins: [terser()]
      }
    ],
    external: ['jquery'],
    plugins: [
      amdToES6(),
      resolve({
        preferBuiltins: false
      }),
      commonjs(),
      typescript({
        declaration: false,
        declarationMap: false
      })
    ]
  },
  
  // ESM build (for modern bundlers)
  {
    input: 'src/js/select2/core.js',
    output: {
      file: 'dist/esm/select2.js',
      format: 'es',
      banner
    },
    external: ['jquery'],
    plugins: [
      amdToES6(),
      resolve({
        preferBuiltins: false
      }),
      commonjs(),
      typescript({
        declaration: true,
        declarationDir: 'dist/esm',
        rootDir: 'src'
      })
    ]
  },

  // CSS builds
  {
    input: 'src/scss/core.scss',
    output: {
      file: 'dist/css/select2.css'
    },
    plugins: [
      postcss({
        extract: true,
        minimize: false,
        use: ['sass']
      })
    ]
  },

  {
    input: 'src/scss/core.scss',
    output: {
      file: 'dist/css/select2.min.css'
    },
    plugins: [
      postcss({
        extract: true,
        minimize: true,
        use: ['sass']
      })
    ]
  },

  // i18n builds
  ...i18nBuilds
];

// Filter builds based on BUILD_TYPE environment variable
let configs = allConfigs;
if (buildType === 'full') {
  // Only build the full version
  configs = allConfigs.filter(config => 
    config.input?.includes('jquery.select2.full.js') || 
    config.input?.includes('core.scss')
  );
}

export default configs;
