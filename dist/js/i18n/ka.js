/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nka = factory());
})(this, (function () { 'use strict';

  // Georgian
    var ka = {
      errorLoading: function () {
        return 'მონაცემების ჩატვირთვა შეუძლებელია.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'გთხოვთ აკრიფეთ ' + overChars + ' სიმბოლოთი ნაკლები';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'გთხოვთ აკრიფეთ ' + remainingChars + ' სიმბოლო ან მეტი';

        return message;
      },
      loadingMore: function () {
        return 'მონაცემების ჩატვირთვა…';
      },
      maximumSelected: function (args) {
        var message = 'თქვენ შეგიძლიათ აირჩიოთ არაუმეტეს ' + args.maximum +
          ' ელემენტი';

        return message;
      },
      noResults: function () {
        return 'რეზულტატი არ მოიძებნა';
      },
      searching: function () {
        return 'ძიება…';
      },
      removeAllItems: function () {
        return 'ამოიღე ყველა ელემენტი';
      }
    };

  return ka;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
