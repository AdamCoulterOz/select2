/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nuk = factory());
})(this, (function () { 'use strict';

  // Ukrainian
    function ending (count, one, couple, more) {
      if (count % 100 > 10 && count % 100 < 15) {
        return more;
      }
      if (count % 10 === 1) {
        return one;
      }
      if (count % 10 > 1 && count % 10 < 5) {
        return couple;
      }
      return more;
    }

    var uk = {
      errorLoading: function () {
        return 'Неможливо завантажити результати';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;
        return 'Будь ласка, видаліть ' + overChars + ' ' +
          ending(args.maximum, 'літеру', 'літери', 'літер');
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;
        return 'Будь ласка, введіть ' + remainingChars + ' або більше літер';
      },
      loadingMore: function () {
        return 'Завантаження інших результатів…';
      },
      maximumSelected: function (args) {
        return 'Ви можете вибрати лише ' + args.maximum + ' ' +
          ending(args.maximum, 'пункт', 'пункти', 'пунктів');
      },
      noResults: function () {
        return 'Нічого не знайдено';
      },
      searching: function () {
        return 'Пошук…';
      },
      removeAllItems: function () {     
        return 'Видалити всі елементи';
      }
    };

  return uk;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
