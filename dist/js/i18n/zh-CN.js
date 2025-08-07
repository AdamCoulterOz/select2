/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nzhCN = factory());
})(this, (function () { 'use strict';

  // Chinese (Simplified)
    var zhCN = {
      errorLoading: function () {
        return '无法载入结果。';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = '请删除' + overChars + '个字符';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = '请再输入至少' + remainingChars + '个字符';

        return message;
      },
      loadingMore: function () {
        return '载入更多结果…';
      },
      maximumSelected: function (args) {
        var message = '最多只能选择' + args.maximum + '个项目';

        return message;
      },
      noResults: function () {
        return '未找到结果';
      },
      searching: function () {
        return '搜索中…';
      },
      removeAllItems: function () {     
        return '删除所有项目';
      }
    };

  return zhCN;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
