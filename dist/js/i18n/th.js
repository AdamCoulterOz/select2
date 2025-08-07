/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nth = factory());
})(this, (function () { 'use strict';

  // Thai
    var th = {
      errorLoading: function () {
        return 'ไม่สามารถค้นข้อมูลได้';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'โปรดลบออก ' + overChars + ' ตัวอักษร';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'โปรดพิมพ์เพิ่มอีก ' + remainingChars + ' ตัวอักษร';

        return message;
      },
      loadingMore: function () {
        return 'กำลังค้นข้อมูลเพิ่ม…';
      },
      maximumSelected: function (args) {
        var message = 'คุณสามารถเลือกได้ไม่เกิน ' + args.maximum + ' รายการ';

        return message;
      },
      noResults: function () {
        return 'ไม่พบข้อมูล';
      },
      searching: function () {
        return 'กำลังค้นข้อมูล…';
      },
      removeAllItems: function () {
        return 'ลบรายการทั้งหมด';
      }
    };

  return th;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
