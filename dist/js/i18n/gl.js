/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18ngl = factory());
})(this, (function () { 'use strict';

  // Galician
    var gl = {
      errorLoading: function () {
        return 'Non foi posíbel cargar os resultados.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        if (overChars === 1) {
          return 'Elimine un carácter';
        }
        return 'Elimine ' + overChars + ' caracteres';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        if (remainingChars === 1) {
          return 'Engada un carácter';
        }
        return 'Engada ' + remainingChars + ' caracteres';
      },
      loadingMore: function () {
        return 'Cargando máis resultados…';
      },
      maximumSelected: function (args) {
        if (args.maximum === 1) {
          return 'Só pode seleccionar un elemento';
        }
        return 'Só pode seleccionar ' + args.maximum + ' elementos';
      },
      noResults: function () {
        return 'Non se atoparon resultados';
      },
      searching: function () {
        return 'Buscando…';
      },
      removeAllItems: function () {
        return 'Elimina todos os elementos';
      }
    };

  return gl;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
