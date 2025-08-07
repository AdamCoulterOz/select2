/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nnb = factory());
})(this, (function () { 'use strict';

  // Norwegian (Bokmål)
    var nb = {
      errorLoading: function () {
        return 'Kunne ikke hente resultater.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Vennligst fjern ' + overChars + ' tegn';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Vennligst skriv inn ' + remainingChars + ' tegn til';
      },
      loadingMore: function () {
        return 'Laster flere resultater…';
      },
      maximumSelected: function (args) {
        return 'Du kan velge maks ' + args.maximum + ' elementer';
      },
      noResults: function () {
        return 'Ingen treff';
      },
      searching: function () {
        return 'Søker…';
      },
      removeAllItems: function () {
        return 'Fjern alle elementer';
      }
    };

  return nb;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
