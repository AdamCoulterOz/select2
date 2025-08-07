/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nne = factory());
})(this, (function () { 'use strict';

  // Nepali
      var ne = {
        errorLoading: function () {
          return 'नतिजाहरु देखाउन सकिएन।';
        },
        inputTooLong: function (args) {
          var overChars = args.input.length - args.maximum;

          var message = 'कृपया ' + overChars + ' अक्षर मेटाउनुहोस्।';

          if (overChars != 1) {
            message += 'कृपया ' + overChars + ' अक्षरहरु मेटाउनुहोस्।';
          }

          return message;
        },
        inputTooShort: function (args) {
          var remainingChars = args.minimum - args.input.length;

          var message = 'कृपया बाँकी रहेका ' + remainingChars +
            ' वा अरु धेरै अक्षरहरु भर्नुहोस्।';

          return message;
        },
        loadingMore: function () {
          return 'अरु नतिजाहरु भरिँदैछन् …';
        },
        maximumSelected: function (args) {
          var message = 'तँपाई ' + args.maximum +
            ' वस्तु मात्र छान्न पाउँनुहुन्छ।';

          if (args.maximum != 1) {
            message = 'तँपाई ' + args.maximum +
              ' वस्तुहरु मात्र छान्न पाउँनुहुन्छ।';
          }

          return message;
        },
        noResults: function () {
          return 'कुनै पनि नतिजा भेटिएन।';
        },
        searching: function () {
          return 'खोजि हुँदैछ…';
        }
      };

  return ne;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
