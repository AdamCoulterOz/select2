/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nfi = factory());
})(this, (function () { 'use strict';

  // Finnish
    var fi = {
      errorLoading: function () {
        return 'Tuloksia ei saatu ladattua.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Ole hyvä ja anna ' + overChars + ' merkkiä vähemmän';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Ole hyvä ja anna ' + remainingChars + ' merkkiä lisää';
      },
      loadingMore: function () {
        return 'Ladataan lisää tuloksia…';
      },
      maximumSelected: function (args) {
        return 'Voit valita ainoastaan ' + args.maximum + ' kpl';
      },
      noResults: function () {
        return 'Ei tuloksia';
      },
      searching: function () {
        return 'Haetaan…';
      },
      removeAllItems: function () {
        return 'Poista kaikki kohteet';
      }
    };

  return fi;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
