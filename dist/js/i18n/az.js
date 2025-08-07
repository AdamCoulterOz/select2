/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18naz = factory());
})(this, (function () { 'use strict';

  // Azerbaijani
    var az = {
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return overChars + ' simvol silin';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return remainingChars + ' simvol daxil edin';
      },
      loadingMore: function () {
        return 'Daha çox nəticə yüklənir…';
      },
      maximumSelected: function (args) {
        return 'Sadəcə ' + args.maximum + ' element seçə bilərsiniz';
      },
      noResults: function () {
        return 'Nəticə tapılmadı';
      },
      searching: function () {
        return 'Axtarılır…';
      },
       removeAllItems: function () {
        return 'Bütün elementləri sil';
      }
    };

  return az;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
