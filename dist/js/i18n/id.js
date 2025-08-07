/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nid = factory());
})(this, (function () { 'use strict';

  // Indonesian
    var id = {
      errorLoading: function () {
        return 'Data tidak boleh diambil.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Hapuskan ' + overChars + ' huruf';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Masukkan ' + remainingChars + ' huruf lagi';
      },
      loadingMore: function () {
        return 'Mengambil data…';
      },
      maximumSelected: function (args) {
        return 'Anda hanya dapat memilih ' + args.maximum + ' pilihan';
      },
      noResults: function () {
        return 'Tidak ada data yang sesuai';
      },
      searching: function () {
        return 'Mencari…';
      },
      removeAllItems: function () {
        return 'Hapus semua item';
      }
    };

  return id;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
