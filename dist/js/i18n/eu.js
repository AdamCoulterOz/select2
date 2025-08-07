/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18neu = factory());
})(this, (function () { 'use strict';

  // Basque
    var eu = {
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Idatzi ';

        if (overChars == 1) {
          message += 'karaktere bat';
        } else {
          message += overChars + ' karaktere';
        }

        message += ' gutxiago';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Idatzi ';

        if (remainingChars == 1) {
          message += 'karaktere bat';
        } else {
          message += remainingChars + ' karaktere';
        }

        message += ' gehiago';

        return message;
      },
      loadingMore: function () {
        return 'Emaitza gehiago kargatzen…';
      },
      maximumSelected: function (args) {
        if (args.maximum === 1) {
          return 'Elementu bakarra hauta dezakezu';
        } else {
          return args.maximum + ' elementu hauta ditzakezu soilik';
        }
      },
      noResults: function () {
        return 'Ez da bat datorrenik aurkitu';
      },
      searching: function () {
        return 'Bilatzen…';
      },
      removeAllItems: function () {
        return 'Kendu elementu guztiak';
      }
    };

  return eu;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
