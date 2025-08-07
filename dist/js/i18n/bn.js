/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nbn = factory());
})(this, (function () { 'use strict';

  // Bangla
      var bn = {
        errorLoading: function () {
          return 'ফলাফলগুলি লোড করা যায়নি।';
        },
        inputTooLong: function (args) {
          var overChars = args.input.length - args.maximum;
    
          var message = 'অনুগ্রহ করে ' + overChars + ' টি অক্ষর মুছে দিন।';
    
          if (overChars != 1) {
            message = 'অনুগ্রহ করে ' + overChars + ' টি অক্ষর মুছে দিন।';
          }
    
          return message;
        },
        inputTooShort: function (args) {
          var remainingChars = args.minimum - args.input.length;
    
          var message = remainingChars + ' টি অক্ষর অথবা অধিক অক্ষর লিখুন।';
    
          return message;
        },
        loadingMore: function () {
          return 'আরো ফলাফল লোড হচ্ছে ...';
        },
        maximumSelected: function (args) {
          var message = args.maximum + ' টি আইটেম নির্বাচন করতে পারবেন।';
    
          if (args.maximum != 1) {
            message = args.maximum + ' টি আইটেম নির্বাচন করতে পারবেন।';
          }
    
          return message;
        },
        noResults: function () {
          return 'কোন ফলাফল পাওয়া যায়নি।';
        },
        searching: function () {
          return 'অনুসন্ধান করা হচ্ছে ...';
        }
      };

  return bn;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
