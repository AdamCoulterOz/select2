/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nel = factory());
})(this, (function () { 'use strict';

  // Greek (el)
    var el = {
      errorLoading: function () {
        return 'Τα αποτελέσματα δεν μπόρεσαν να φορτώσουν.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Παρακαλώ διαγράψτε ' + overChars + ' χαρακτήρ';

        if (overChars == 1) {
          message += 'α';
        }
        if (overChars != 1) {
          message += 'ες';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Παρακαλώ συμπληρώστε ' + remainingChars +
          ' ή περισσότερους χαρακτήρες';

        return message;
      },
      loadingMore: function () {
        return 'Φόρτωση περισσότερων αποτελεσμάτων…';
      },
      maximumSelected: function (args) {
        var message = 'Μπορείτε να επιλέξετε μόνο ' + args.maximum + ' επιλογ';

        if (args.maximum == 1) {
          message += 'ή';
        }

        if (args.maximum != 1) {
          message += 'ές';
        }

        return message;
      },
      noResults: function () {
        return 'Δεν βρέθηκαν αποτελέσματα';
      },
      searching: function () {
        return 'Αναζήτηση…';
      },
      removeAllItems: function () {
        return 'Καταργήστε όλα τα στοιχεία';
      }
    };

  return el;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
