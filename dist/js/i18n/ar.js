/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nar = factory());
})(this, (function () { 'use strict';

  // Arabic
    var ar = {
      errorLoading: function () {
        return 'لا يمكن تحميل النتائج';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'الرجاء حذف ' + overChars + ' عناصر';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'الرجاء إضافة ' + remainingChars + ' عناصر';
      },
      loadingMore: function () {
        return 'جاري تحميل نتائج إضافية...';
      },
      maximumSelected: function (args) {
        return 'تستطيع إختيار ' + args.maximum + ' بنود فقط';
      },
      noResults: function () {
        return 'لم يتم العثور على أي نتائج';
      },
      searching: function () {
        return 'جاري البحث…';
      },
       removeAllItems: function () {
        return 'قم بإزالة كل العناصر';
      }
    };

  return ar;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
