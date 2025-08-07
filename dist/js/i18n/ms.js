/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nms = factory());
})(this, (function () { 'use strict';

  // Malay
    var ms = {
      errorLoading: function () {
        return 'Keputusan tidak berjaya dimuatkan.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Sila hapuskan ' + overChars + ' aksara';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Sila masukkan ' + remainingChars + ' atau lebih aksara';
      },
      loadingMore: function () {
        return 'Sedang memuatkan keputusan…';
      },
      maximumSelected: function (args) {
        return 'Anda hanya boleh memilih ' + args.maximum + ' pilihan';
      },
      noResults: function () {
        return 'Tiada padanan yang ditemui';
      },
      searching: function () {
        return 'Mencari…';
      },
      removeAllItems: function () {
        return 'Keluarkan semua item';
      }
    };

  return ms;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
