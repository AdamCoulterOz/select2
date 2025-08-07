/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nhy = factory());
})(this, (function () { 'use strict';

  // Armenian
    var hy = {
      errorLoading: function () {
        return 'Արդյունքները հնարավոր չէ բեռնել։';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Խնդրում ենք հեռացնել ' + overChars + ' նշան';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Խնդրում ենք մուտքագրել ' + remainingChars +
          ' կամ ավել նշաններ';

        return message;
      },
      loadingMore: function () {
        return 'Բեռնվում են նոր արդյունքներ․․․';
      },
      maximumSelected: function (args) {
        var message = 'Դուք կարող եք ընտրել առավելագույնը ' + args.maximum +
          ' կետ';

        return message;
      },
      noResults: function () {
        return 'Արդյունքներ չեն գտնվել';
      },
      searching: function () {
        return 'Որոնում․․․';
      },
      removeAllItems: function () {
        return 'Հեռացնել բոլոր տարրերը';
      }
    };

  return hy;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
