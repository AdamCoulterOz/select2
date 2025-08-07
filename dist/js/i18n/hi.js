/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nhi = factory());
})(this, (function () { 'use strict';

  // Hindi
    var hi = {
      errorLoading: function () {
        return 'परिणामों को लोड नहीं किया जा सका।';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message =  overChars + ' अक्षर को हटा दें';

        if (overChars > 1) {
          message = overChars + ' अक्षरों को हटा दें ';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'कृपया ' + remainingChars + ' या अधिक अक्षर दर्ज करें';

        return message;
      },
      loadingMore: function () {
        return 'अधिक परिणाम लोड हो रहे है...';
      },
      maximumSelected: function (args) {
        var message = 'आप केवल ' + args.maximum + ' आइटम का चयन कर सकते हैं';
        return message;
      },
      noResults: function () {
        return 'कोई परिणाम नहीं मिला';
      },
      searching: function () {
        return 'खोज रहा है...';
      },
      removeAllItems: function () {
        return 'सभी वस्तुओं को हटा दें';
      }
    };

  return hi;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
