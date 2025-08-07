/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nhr = factory());
})(this, (function () { 'use strict';

  // Croatian
    function character (n) {
      var message = ' ' + n + ' znak';

      if (n % 10 < 5 && n % 10 > 0 && (n % 100 < 5 || n % 100 > 19)) {
        if (n % 10 > 1) {
          message += 'a';
        }
      } else {
        message += 'ova';
      }

      return message;
    }

    var hr = {
      errorLoading: function () {
        return 'Preuzimanje nije uspjelo.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Unesite ' + character(overChars);
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Unesite još ' + character(remainingChars);
      },
      loadingMore: function () {
        return 'Učitavanje rezultata…';
      },
      maximumSelected: function (args) {
        return 'Maksimalan broj odabranih stavki je ' + args.maximum;
      },
      noResults: function () {
        return 'Nema rezultata';
      },
      searching: function () {
        return 'Pretraga…';
      },
      removeAllItems: function () {
        return 'Ukloni sve stavke';
      }
    };

  return hr;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
