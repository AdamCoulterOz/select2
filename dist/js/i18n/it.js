/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nit = factory());
})(this, (function () { 'use strict';

  // Italian
    var it = {
      errorLoading: function () {
        return 'I risultati non possono essere caricati.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Per favore cancella ' + overChars + ' caratter';

        if (overChars !== 1) {
          message += 'i';
        } else {
          message += 'e';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Per favore inserisci ' +remainingChars+ ' o più caratteri';

        return message;
      },
      loadingMore: function () {
        return 'Caricando più risultati…';
      },
      maximumSelected: function (args) {
        var message = 'Puoi selezionare solo ' + args.maximum + ' element';

        if (args.maximum !== 1) {
          message += 'i';
        } else {
          message += 'o';
        }

        return message;
      },
      noResults: function () {
        return 'Nessun risultato trovato';
      },
      searching: function () {
        return 'Sto cercando…';
      },
      removeAllItems: function () {
        return 'Rimuovi tutti gli oggetti';
      }
    };

  return it;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
