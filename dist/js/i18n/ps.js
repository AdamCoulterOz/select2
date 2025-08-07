/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nps = factory());
})(this, (function () { 'use strict';

  // Pashto (پښتو)
    var ps = {
      errorLoading: function () {
        return 'پايلي نه سي ترلاسه کېدای';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'د مهربانۍ لمخي ' + overChars + ' توری ړنګ کړئ';

        if (overChars != 1) {
          message = message.replace('توری', 'توري');
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'لږ تر لږه ' + remainingChars + ' يا ډېر توري وليکئ';

        return message;
      },
      loadingMore: function () {
        return 'نوري پايلي ترلاسه کيږي...';
      },
      maximumSelected: function (args) {
        var message = 'تاسو يوازي ' + args.maximum + ' قلم په نښه کولای سی';

        if (args.maximum != 1) {
          message = message.replace('قلم', 'قلمونه');
        }

        return message;
      },
      noResults: function () {
        return 'پايلي و نه موندل سوې';
      },
      searching: function () {
        return 'لټول کيږي...';
      },
      removeAllItems: function () {
        return 'ټول توکي لرې کړئ';
      }
    };

  return ps;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
