/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nfr = factory());
})(this, (function () { 'use strict';

  // French
    var fr = {
      errorLoading: function () {
        return 'Les résultats ne peuvent pas être chargés.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Supprimez ' + overChars + ' caractère' +
          ((overChars > 1) ? 's' : '');
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        return 'Saisissez au moins ' + remainingChars + ' caractère' +
          ((remainingChars > 1) ? 's' : '');
      },
      loadingMore: function () {
        return 'Chargement de résultats supplémentaires…';
      },
      maximumSelected: function (args) {
        return 'Vous pouvez seulement sélectionner ' + args.maximum +
          ' élément' + ((args.maximum > 1) ? 's' : '');
      },
      noResults: function () {
        return 'Aucun résultat trouvé';
      },
      searching: function () {
        return 'Recherche en cours…';
      },
      removeAllItems: function () {
        return 'Supprimer tous les éléments';
      },
      removeItem: function () {
        return 'Supprimer l\'élément';
      }
    };

  return fr;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
