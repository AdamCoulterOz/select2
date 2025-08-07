/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nhu = factory());
})(this, (function () { 'use strict';

  // Hungarian
    var hu = {
      errorLoading: function () {
        return 'Az eredmények betöltése nem sikerült.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Túl hosszú. ' + overChars + ' karakterrel több, mint kellene.';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Túl rövid. Még ' + remainingChars + ' karakter hiányzik.';
      },
      loadingMore: function () {
        return 'Töltés…';
      },
      maximumSelected: function (args) {
        return 'Csak ' + args.maximum + ' elemet lehet kiválasztani.';
      },
      noResults: function () {
        return 'Nincs találat.';
      },
      searching: function () {
        return 'Keresés…';
      },
      removeAllItems: function () {
        return 'Távolítson el minden elemet';
      },
      removeItem: function () {
        return 'Elem eltávolítása';
      },
      search: function() {
        return 'Keresés';
      }
    };

  return hu;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
