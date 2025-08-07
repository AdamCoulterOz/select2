/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nnl = factory());
})(this, (function () { 'use strict';

  // Dutch
    var nl = {
      errorLoading: function () {
        return 'De resultaten konden niet worden geladen.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Gelieve ' + overChars + ' karakters te verwijderen';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Gelieve ' + remainingChars +
          ' of meer karakters in te voeren';

        return message;
      },
      loadingMore: function () {
        return 'Meer resultaten laden…';
      },
      maximumSelected: function (args) {
        var verb = args.maximum == 1 ? 'kan' : 'kunnen';
        var message = 'Er ' + verb + ' maar ' + args.maximum + ' item';

        if (args.maximum != 1) {
          message += 's';
        }
        message += ' worden geselecteerd';

        return message;
      },
      noResults: function () {
        return 'Geen resultaten gevonden…';
      },
      searching: function () {
        return 'Zoeken…';
      },
      removeAllItems: function () {
        return 'Verwijder alle items';
      }
    };

  return nl;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
