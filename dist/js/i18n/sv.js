/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nsv = factory());
})(this, (function () { 'use strict';

  // Swedish
    var sv = {
      errorLoading: function () {
        return 'Resultat kunde inte laddas.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Vänligen sudda ut ' + overChars + ' tecken';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Vänligen skriv in ' + remainingChars +
                      ' eller fler tecken';

        return message;
      },
      loadingMore: function () {
        return 'Laddar fler resultat…';
      },
      maximumSelected: function (args) {
        var message = 'Du kan max välja ' + args.maximum + ' element';

        return message;
      },
      noResults: function () {
        return 'Inga träffar';
      },
      searching: function () {
        return 'Söker…';
      },
      removeAllItems: function () {
        return 'Ta bort alla objekt';
      }
    };

  return sv;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
