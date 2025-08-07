/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nfa = factory());
})(this, (function () { 'use strict';

  // Farsi (Persian)
    var fa = {
      errorLoading: function () {
        return 'امکان بارگذاری نتایج وجود ندارد.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'لطفاً ' + overChars + ' کاراکتر را حذف نمایید';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'لطفاً تعداد ' + remainingChars + ' کاراکتر یا بیشتر وارد نمایید';

        return message;
      },
      loadingMore: function () {
        return 'در حال بارگذاری نتایج بیشتر...';
      },
      maximumSelected: function (args) {
        var message = 'شما تنها می‌توانید ' + args.maximum + ' آیتم را انتخاب نمایید';

        return message;
      },
      noResults: function () {
        return 'هیچ نتیجه‌ای یافت نشد';
      },
      searching: function () {
        return 'در حال جستجو...';
      },
      removeAllItems: function () {
        return 'همه موارد را حذف کنید';
      }
    };

  return fa;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
