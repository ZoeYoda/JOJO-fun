
import { Language } from './types';

export const TRANSLATIONS = {
  en: {
    headerTitle: "JOJO MAKER",
    uploadTitle: "AWAKEN YOUR STAND",
    uploadBtn: "Upload",
    retakeBtn: "RETAKE PHOTO",
    userLabel: "THE USER",
    standbyTitle: "Standby",
    standbySub: "Awaiting User Input...",
    loadingAnalyze: "Measuring Spirit Energy...",
    loadingArt: "Manifesting Stand...",
    errorTitle: "RETIRED!",
    errorBtn: "TRY AGAIN",
    standName: "Stand Name",
    abilities: "Abilities",
    battleCry: "Battle Cry",
    footer: "Powered by Google Gemini 2.5 • Morioh-cho Radio",
    partTitle: "Part 9",
    partSub: "JOJOLANDS",
    stats: { 
      power: "POWER", 
      speed: "SPEED", 
      range: "RANGE", 
      durability: "STAY", 
      precision: "PRECISION", 
      potential: "POTENTIAL" 
    }
  },
  zh: {
    headerTitle: "JOJO 替身生成器",
    uploadTitle: "觉醒你的替身",
    uploadBtn: "上传图片",
    retakeBtn: "重拍/更换",
    userLabel: "替身使者",
    standbyTitle: "待机中",
    standbySub: "等待用户输入...",
    loadingAnalyze: "精神能量测定中...",
    loadingArt: "替身具象化进行中...",
    errorTitle: "再起不能!",
    errorBtn: "重试",
    standName: "替身名",
    abilities: "能力",
    battleCry: "破坏喊叫",
    footer: "由 Google Gemini 2.5 驱动 • 杜王町电台",
    partTitle: "第九部",
    partSub: "乔乔福音",
    stats: { 
      power: "破坏力", 
      speed: "速度", 
      range: "射程", 
      durability: "持续力", 
      precision: "精密性", 
      potential: "成长性" 
    }
  },
  ja: {
    headerTitle: "JOJOメーカー",
    uploadTitle: "スタンドを覚醒せよ",
    uploadBtn: "アップロード",
    retakeBtn: "撮り直す",
    userLabel: "本体",
    standbyTitle: "スタンバイ",
    standbySub: "入力待ち...",
    loadingAnalyze: "精神エネルギー測定中...",
    loadingArt: "スタンド発現中...",
    errorTitle: "再起不能!",
    errorBtn: "やり直す",
    standName: "スタンド名",
    abilities: "能力",
    battleCry: "叫び",
    footer: "Powered by Google Gemini 2.5 • 杜王町RADIO",
    partTitle: "第9部",
    partSub: "ジョジョランズ",
    stats: { 
      power: "破壊力", 
      speed: "スピード", 
      range: "射程距離", 
      durability: "持続力", 
      precision: "精密動作", 
      potential: "成長性" 
    }
  }
};

export const getTranslation = (lang: Language) => TRANSLATIONS[lang];
