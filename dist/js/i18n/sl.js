/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nsl = factory());
})(this, (function () { 'use strict';

  // Slovene
    var sl = {
      errorLoading: function () {
        return 'Zadetkov iskanja ni bilo mogoče naložiti.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Prosim zbrišite ' + overChars + ' znak';

        if (overChars == 2) {
          message += 'a';
        } else if (overChars != 1) {
          message += 'e';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Prosim vpišite še ' + remainingChars + ' znak';

        if (remainingChars == 2) {
          message += 'a';
        } else if (remainingChars != 1) {
          message += 'e';
        }

        return message;
      },
      loadingMore: function () {
        return 'Nalagam več zadetkov…';
      },
      maximumSelected: function (args) {
        var message = 'Označite lahko največ ' + args.maximum + ' predmet';

        if (args.maximum == 2) {
          message += 'a';
        } else if (args.maximum != 1) {
          message += 'e';
        }

        return message;
      },
      noResults: function () {
        return 'Ni zadetkov.';
      },
      searching: function () {
        return 'Iščem…';
      },
      removeAllItems: function () {
        return 'Odstranite vse elemente';
      }
    };

  return sl;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
