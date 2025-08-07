/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nlv = factory());
})(this, (function () { 'use strict';

  // Latvian
    function ending (count, eleven, singular, other) {
      if (count === 11) {
        return eleven;
      }

      if (count % 10 === 1) {
        return singular;
      }

      return other;
    }

    var lv = {
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Lūdzu ievadiet par  ' + overChars;

        message += ' simbol' + ending(overChars, 'iem', 'u', 'iem');

        return message + ' mazāk';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Lūdzu ievadiet vēl ' + remainingChars;

        message += ' simbol' + ending(remainingChars, 'us', 'u', 'us');

        return message;
      },
      loadingMore: function () {
        return 'Datu ielāde…';
      },
      maximumSelected: function (args) {
        var message = 'Jūs varat izvēlēties ne vairāk kā ' + args.maximum;

        message += ' element' + ending(args.maximum, 'us', 'u', 'us');

        return message;
      },
      noResults: function () {
        return 'Sakritību nav';
      },
      searching: function () {
        return 'Meklēšana…';
      },
      removeAllItems: function () {
        return 'Noņemt visus vienumus';
      }
    };

  return lv;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
