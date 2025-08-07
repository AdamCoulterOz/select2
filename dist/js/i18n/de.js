/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nde = factory());
})(this, (function () { 'use strict';

  // German
    var de = {
      errorLoading: function () {
        return 'Die Ergebnisse konnten nicht geladen werden.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Bitte ' + overChars + ' Zeichen weniger eingeben';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Bitte ' + remainingChars + ' Zeichen mehr eingeben';
      },
      loadingMore: function () {
        return 'Lade mehr Ergebnisse…';
      },
      maximumSelected: function (args) {
        var message = 'Sie können nur ' + args.maximum + ' Element';

        if (args.maximum != 1) {
          message += 'e';
        }

        message += ' auswählen';

        return message;
      },
      noResults: function () {
        return 'Keine Übereinstimmungen gefunden';
      },
      searching: function () {
        return 'Suche…';
      },
      removeAllItems: function () {
        return 'Entferne alle Elemente';
      }
    };

  return de;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
