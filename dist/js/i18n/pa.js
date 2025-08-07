/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18npa = factory());
})(this, (function () { 'use strict';

  // Punjabi
    var pa = {
      errorLoading: function () {
        return 'ਨਤੀਜੇ ਲੋਡ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕਦੇ ।';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var charCount = (overChars != 1) ? ' ਅੱਖਰਾਂ ਨੂੰ ' : ' ਅੱਖਰ ';

        var message = 'ਕ੍ਰਿਪਾ ਕਰਕੇ ' + overChars + charCount + 'ਮਿਟਾਓ ।';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var charCount = (remainingChars > 1) ? ' ਅੱਖਰਾਂ ' : ' ਅੱਖਰ ';

        /**
        * @param {string} messageX [X:A-Z]
        * @description: Sentence splitted into sub-parts
        */
        var subPartA = 'ਕ੍ਰਿਪਾ ਕਰਕੇ ';
        var subPartB = remainingChars + ' ਜਾਂ ' + remainingChars;
        var subPartC = ' ਤੋਂ ਵੱਧ' + charCount +'ਦੀ ਵਰਤੋਂ ਕਰੋ ।';

        var message = subPartA + subPartB + subPartC;

        return message;
      },
      loadingMore: function () {
        return 'ਹੋਰ ਨਤੀਜੇ ਲੋਡ ਹੋ ਰਹੇ ਹਨ ...।';
      },
      maximumSelected: function (args) {
        var message = 'ਤੁਸੀਂ ਸਿਰਫ਼ ' + args.maximum + ' ਨਤੀਜਾ ਚੁਣ ਸਕਦੇ ਹੋ ।';

        if(args.maximum != 1) {
          message = 'ਤੁਸੀਂ ਸਿਰਫ਼ ' + args.maximum + ' ਨਤੀਜੇ ਚੁਣ ਸਕਦੇ ਹੋ ।';
        }

        return message;
      },
      noResults: function () {
        return 'ਨਤੀਜਾ ਨਹੀਂ ਮਿਲ ਰਿਹਾ ਹੈ ।';
      },
      searching: function () {
        return 'ਖ਼ੋਜ ਕਰ ਰਹੇਂ ਹਾਂ ...।';
      },
      removeAllItems: function () {
        return 'ਸਾਰੇ ਨਤੀਜੇ ਮਿਟਾਓ ।';
      }
    };

  return pa;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
