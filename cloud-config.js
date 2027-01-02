/* Firebase 設定。呢啲唔係密碼，網站本身就要用到，公開冇問題；
   真正守門嘅係 Firestore 規則（淨係呢個登入名先讀寫到 maths/…）同家長自己定嘅登入密碼。
   三樣有一樣冇填＝雲端功能關咗，網站同以前一樣。 */
window.CLOUD_CFG = {
  projectId: '',
  apiKey: '',
  email: 'maths@example.com'
};
