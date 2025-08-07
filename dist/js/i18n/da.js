/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nda = factory());
})(this, (function () { 'use strict';

  // Danish
    var da = {
      errorLoading: function () {
        return 'Resultaterne kunne ikke indlæses.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Angiv venligst ' + overChars + ' tegn mindre';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Angiv venligst ' + remainingChars + ' tegn mere';
      },
      loadingMore: function () {
        return 'Indlæser flere resultater…';
      },
      maximumSelected: function (args) {
        var message = 'Du kan kun vælge ' + args.maximum + ' emne';

        if (args.maximum != 1) {
          message += 'r';
        }

        return message;
      },
      noResults: function () {
        return 'Ingen resultater fundet';
      },
      searching: function () {
        return 'Søger…';
      },
      removeAllItems: function () {
        return 'Fjern alle elementer';
      }
    };

  return da;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
