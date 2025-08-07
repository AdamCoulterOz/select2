/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18ntr = factory());
})(this, (function () { 'use strict';

  // Turkish
    var tr = {
      errorLoading: function (){
        return 'Sonuç yüklenemedi';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = overChars + ' karakter daha girmelisiniz';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'En az ' + remainingChars + ' karakter daha girmelisiniz';

        return message;
      },
      loadingMore: function () {
        return 'Daha fazla…';
      },
      maximumSelected: function (args) {
        var message = 'Sadece ' + args.maximum + ' seçim yapabilirsiniz';

        return message;
      },
      noResults: function () {
        return 'Sonuç bulunamadı';
      },
      searching: function () {
        return 'Aranıyor…';
      },
      removeAllItems: function () {     
        return 'Tüm öğeleri kaldır';
      }
    };

  return tr;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
