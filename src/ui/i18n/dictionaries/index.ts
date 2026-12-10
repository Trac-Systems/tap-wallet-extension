import {enUS} from './en-US';
import {deDE} from './de-DE';
import {esES} from './es-ES';
import {ptBR} from './pt-BR';
import {zhCN} from './zh-CN';
import {frFR} from './fr-FR'
import {ruRU} from './ru-RU';
import type {Language, TranslationDictionary} from '../types';


export const dictionaries: Record<Language, TranslationDictionary> = {
  'en-US': enUS,
  'zh-CN': zhCN,
  'pt-BR': ptBR,
  'es-ES': esES,
  'de-DE': deDE,
  'fr-FR': frFR,
  'ru-RU': ruRU,
};
