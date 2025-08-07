/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nhe = factory());
})(this, (function () { 'use strict';

  // Hebrew
    var he = {
      errorLoading: function () {
        return 'שגיאה בטעינת התוצאות';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'נא למחוק ';

        if (overChars === 1) {
          message += 'תו אחד';
        } else {
          message += overChars + ' תווים';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'נא להכניס ';

        if (remainingChars === 1) {
          message += 'תו אחד';
        } else {
          message += remainingChars + ' תווים';
        }

        message += ' או יותר';

        return message;
      },
      loadingMore: function () {
        return 'טוען תוצאות נוספות…';
      },
      maximumSelected: function (args) {
        var message = 'באפשרותך לבחור עד ';

        if (args.maximum === 1) {
          message += 'פריט אחד';
        } else {
          message += args.maximum + ' פריטים';
        }

        return message;
      },
      noResults: function () {
        return 'לא נמצאו תוצאות';
      },
      searching: function () {
        return 'מחפש…';
      },
      removeAllItems: function () {
        return 'הסר את כל הפריטים';
      }
    };

  return he;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
