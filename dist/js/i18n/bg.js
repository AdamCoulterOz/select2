/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nbg = factory());
})(this, (function () { 'use strict';

  // Bulgarian
    var bg = {
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Моля въведете с ' + overChars + ' по-малко символ';

        if (overChars > 1) {
          message += 'a';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Моля въведете още ' + remainingChars + ' символ';

        if (remainingChars > 1) {
          message += 'a';
        }

        return message;
      },
      loadingMore: function () {
        return 'Зареждат се още…';
      },
      maximumSelected: function (args) {
        var message = 'Можете да направите до ' + args.maximum + ' ';

        if (args.maximum > 1) {
          message += 'избора';
        } else {
          message += 'избор';
        }

        return message;
      },
      noResults: function () {
        return 'Няма намерени съвпадения';
      },
      searching: function () {
        return 'Търсене…';
      },
      removeAllItems: function () {
        return 'Премахнете всички елементи';
      }
    };

  return bg;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
