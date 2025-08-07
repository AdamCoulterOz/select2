/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nru = factory());
})(this, (function () { 'use strict';

  // Russian
    function ending (count, one, couple, more) {
      if (count % 10 < 5 && count % 10 > 0 &&
          count % 100 < 5 || count % 100 > 20) {
        if (count % 10 > 1) {
          return couple;
        }
      } else {
        return more;
      }

      return one;
    }

    var ru = {
      errorLoading: function () {
        return 'Невозможно загрузить результаты';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Пожалуйста, введите на ' + overChars + ' символ';

        message += ending(overChars, '', 'a', 'ов');

        message += ' меньше';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Пожалуйста, введите ещё хотя бы ' + remainingChars +
          ' символ';

        message += ending(remainingChars, '', 'a', 'ов');

        return message;
      },
      loadingMore: function () {
        return 'Загрузка данных…';
      },
      maximumSelected: function (args) {
        var message = 'Вы можете выбрать не более ' + args.maximum + ' элемент';

        message += ending(args.maximum, '', 'a', 'ов');

        return message;
      },
      noResults: function () {
        return 'Совпадений не найдено';
      },
      searching: function () {
        return 'Поиск…';
      },
      removeAllItems: function () {
        return 'Удалить все элементы';
      }
    };

  return ru;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
