/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nmk = factory());
})(this, (function () { 'use strict';

  // Macedonian
    var mk = {
      inputTooLong: function (args) {
        args.input.length - args.maximum;

        var message = 'Ве молиме внесете ' + args.maximum + ' помалку карактер';

        if (args.maximum !== 1) {
          message += 'и';
        }

        return message;
      },
      inputTooShort: function (args) {
        args.minimum - args.input.length;

        var message = 'Ве молиме внесете уште ' + args.maximum + ' карактер';

        if (args.maximum !== 1) {
          message += 'и';
        }

        return message;
      },
      loadingMore: function () {
        return 'Вчитување резултати…';
      },
      maximumSelected: function (args) {
        var message = 'Можете да изберете само ' + args.maximum + ' ставк';

        if (args.maximum === 1) {
          message += 'а';
        } else {
          message += 'и';
        }

        return message;
      },
      noResults: function () {
        return 'Нема пронајдено совпаѓања';
      },
      searching: function () {
        return 'Пребарување…';
      },
      removeAllItems: function () {
        return 'Отстрани ги сите предмети';
      }
    };

  return mk;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
