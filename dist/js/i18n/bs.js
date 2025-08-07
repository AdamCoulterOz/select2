/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nbs = factory());
})(this, (function () { 'use strict';

  // Bosnian
    function ending (count, one, some, many) {
      if (count % 10 == 1 && count % 100 != 11) {
        return one;
      }

      if (count % 10 >= 2 && count % 10 <= 4 &&
        (count % 100 < 12 || count % 100 > 14)) {
          return some;
      }

      return many;
    }

    var bs = {
      errorLoading: function () {
        return 'Preuzimanje nije uspijelo.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Obrišite ' + overChars + ' simbol';

        message += ending(overChars, '', 'a', 'a');

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Ukucajte bar još ' + remainingChars + ' simbol';

        message += ending(remainingChars, '', 'a', 'a');

        return message;
      },
      loadingMore: function () {
        return 'Preuzimanje još rezultata…';
      },
      maximumSelected: function (args) {
        var message = 'Možete izabrati samo ' + args.maximum + ' stavk';

        message += ending(args.maximum, 'u', 'e', 'i');

        return message;
      },
      noResults: function () {
        return 'Ništa nije pronađeno';
      },
      searching: function () {
        return 'Pretraga…';
      },
      removeAllItems: function () {
        return 'Uklonite sve stavke';
      }
    };

  return bs;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
