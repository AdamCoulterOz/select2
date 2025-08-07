/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nkm = factory());
})(this, (function () { 'use strict';

  // Khmer
    var km = {
      errorLoading: function () {
        return 'មិនអាចទាញយកទិន្នន័យ';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'សូមលុបចេញ  ' + overChars + ' អក្សរ';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'សូមបញ្ចូល' + remainingChars + ' អក្សរ រឺ ច្រើនជាងនេះ';

        return message;
      },
      loadingMore: function () {
        return 'កំពុងទាញយកទិន្នន័យបន្ថែម...';
      },
      maximumSelected: function (args) {
        var message = 'អ្នកអាចជ្រើសរើសបានតែ ' + args.maximum + ' ជម្រើសប៉ុណ្ណោះ';

        return message;
      },
      noResults: function () {
        return 'មិនមានលទ្ធផល';
      },
      searching: function () {
        return 'កំពុងស្វែងរក...';
      },
      removeAllItems: function () {
        return 'លុបធាតុទាំងអស់';
      }
    };

  return km;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
