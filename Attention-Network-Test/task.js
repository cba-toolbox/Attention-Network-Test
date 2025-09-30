/**
 * task.js
 * jsPsych 7.0 ライブラリのフレームワークを用いて作成した
 * Attention Networks 課題を行うスクリプトです。
 * バージョン: 220124
 */


////////////////////////////////////////
//// 課題の設定

/**
 * ユーザー定義設定を取得します。
 * ユーザー定義設定を変更する場合はこの関数内で行ってください。
 */
const getUserDefinedSettings = () => ({
  /**
   * 固視点の設定です。
   */
  fixation: {
     /**
      * マーカーを指定します。
      */
    marker: '+',

    /**
     * サイズを指定します。
     */
    size: '5%',

    /**
     * 1 回目の固視点表示の時間を設定します。単位はミリ秒です。
     * 配列で与えられた場合は、その中からランダムに選択されます。
     */
    duration1: [400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600],

    /**
     * 2 回目の固視点表示の時間を設定します。単位はミリ秒です。
     * 配列で与えられた場合は、その中からランダムに選択されます。
     */
    duration2: 400,
  },

  /**
   * キューの設定です。
   */
  cue: {
    /**
     * キューの画像ファイル名を指定します。
     */
    image: 'symbolstar.png',

    /**
     * キューのサイズを指定します。
     */
    size: '5%',

    /**
     * 呈示するキュー刺激の種類を定義します。
     * 利用可能なキュー刺激の種類は 'no cue', 'center cue',
     * 'double cue', 'spacial cue' の 4 種類です。
     * これ以外の値が設定された場合は無視されます。
     */
    type: [
      'no cue',
      'center cue',
      'double cue',
      'spacial cue',
    ],

    /**
     * キュー刺激の呈示時間を指定します。単位はミリ秒です。
     */
    duration: 100,
  },

  /**
   * フランカー刺激の設定です。
   */
  flanker: {
    /**
     * 矢印の方向を示します。
     */
    direction: {
      left: {
        image: 'l.png',
      },
      right: {
        image: 'r.png',
      },
    },


    /**
     * 矢印のサイズを指定します。
     */
    size: '10%',

    /**
     * フランカー刺激の表示位置を表します。
     */
    position: {
      /**
       * 上部の位置を指定します。
       */
      upper: {
        target: { x: '50%', y: '45%' },
        flanker: [
          { x: '36%', y: '45%' },
          { x: '43%', y: '45%' },
          { x: '57%', y: '45%' },
          { x: '64%', y: '45%' },
        ],
      },

      /**
       * 下部の位置を指定します。
       */
      lower: {
        target: { x: '50%', y: '55%'},
        flanker: [
          { x: '36%', y: '55%' },
          { x: '43%', y: '55%' },
          { x: '57%', y: '55%' },
          { x: '64%', y: '55%' },
        ],
      },
    },

    /**
     * フランカー刺激の種類を表します。
     */
    type: [
      'neutral',
      'congurent',
      'incongruent',
    ],

    /**
     * フランカー試行の時間を指定します。
     */
    duration: 1700,

    /**
     * フランカー試行に対するレスポンス キーを指定します。
     */
    responseKey: {
      left: 'F',
      right: 'J',
    },
  },

  /**
   * キー説明の表示設定です。
   */
  keyReminder: {
    left: {
      text: '左: \'%KEY%\' キー',
      position: { x: '20%', y: '15%' },
      font: 'Arial',
      color: 'blue',
      size: '5%',
    },
   right: {
      text: '右: \'%KEY%\' キー',
      position: { x: '80%', y: '15%' },
      font: 'Arial',
      color: 'blue',
      size: '5%',
    },
  },

  /**
   * 1 回の試行の時間を指定します。
   */
  totalTrialDuration: 4000,

  /**
   * 1 パターンの試行を何回繰り返すかを指定します。
   */
  repetitions: 2,

  /**
   * 試行前の準備の時間を指定します。
   */
  readyDuration: 5000,


  /**
   * 課題説明に関する設定です。
   */
  instruction: {
    images: {
      lllll: {
        image: 'lllll.png',
      },
      llrll: {
        image: 'llrll.png',
      },
      rrlrr: {
        image: 'rrlrr.png',
      },
      fixation: {
        image: 'introfixationpic.png',
      },
      cue: {
        image: 'introcues.png',
      },
    },
  },

  /**
   * 練習ブロックで被験者に示すフィードバックに関する設定です。
   */
  practice: {
    feedback: {
      /**
       * 正解時の表示設定です。
       */
      correct: {
        text: '正解です。',
        position: { x: '50%', y: '20%' },
        font: 'Arial',
        color: 'green',
        size: '5%',
      },
      /**
       * 不正解時の表示設定です。
       */
      failure: {
        text: '不正解です。',
        position: { x: '50%', y: '20%' },
        font: 'Arial',
        color: 'red',
        size: '5%',
      },
      /**
       * 反応時間呈示の表示設定です。
       */
      response: {
        text: '反応時間：%response_time% ms',
        position: { x: '50%', y: '30%' },
        font: 'Arial',
        color: 'black',
        size: '5%',
      },
      /**
       * フィードバックを表示する時間を指定します。単位はミリ秒です。
       */
      duration: 750,
    },
  },

  /**
   * 画像ファイルを格納したディレクトリのパスを指定します。
   * html ファイルからの相対パスで指定してください。
   */
  imageDirectory: 'attention-networks-task/images/',
});


////////////////////////////////////////
//// 課題の構成

/**
 * 課題のタイムラインを生成します。
 * @returns 課題のタイムライン
 */
const prepareTimeline = () => {

  // 設定を読み込みます。
  const settings = prepareSettings();

  return [
    // フルスクリーン表示に切り替えます。
    setFullScreen(),

    // 画像ファイルを事前にロードします。
    preloadImages(...extractImagePath(settings)),

    // マウス カーソルを非表示にします。
    setCursorVisibility(false),

    // 課題の説明文を表示します。
    showTaskInstruction(settings),

    // 練習用課題を実施します。
    doPractice(settings),

    // 課題を行います。
    repeat(3, (index) => doAttentionNetworksTask(settings, index)),

    // 課題の終了文を表示します。
    showEndInstruction(),

    // マウス カーソルを表示します。
    setCursorVisibility(true),

    // フルスクリーン表示を解除します。
    cancelFullScreen(),
  ];
};


////////////////////////////////////////
//// 課題の構成要素

/**
 * 画面をフルスクリーン表示に切り替えます。
 * @returns 試行オブジェクト
 */
const setFullScreen = () => {
  // jspsych_init.js スクリプトで fullscreen 全画面表示オブジェクトがすでに
  // 定義されている場合は、それを返します。そうで無い場合は新規に生成して返します。
  if (typeof fullscreen !== 'undefined') {
    return fullscreen;
  } else {
    return {
      type: jsPsychFullscreen,
      message: "<p><span style='font-size:20pt;'>それでは課題をはじめます。</span></p>" +
               "<p><span style='font-size:20pt;'>以下の「開始」を押すと，全画面になって課題がはじまります。</span></p>" +
               "<p><span style='font-size:20pt;'>課題を途中で終了する場合は、エスケープ キーを押して全画面を解除し、</span></p>" +
               "<p><span style='font-size:20pt;'>ブラウザーを閉じてください。</span></p>",
      button_label: "<p style='font-size:20px'>開始</p>",
      fullscreen_mode: true,
    };
  }
};

/**
 * マウス カーソルの表示/非表示状態を設定するブロック定義を生成します。
 * @param {boolean} visibility 表示/非表示状態
 * @returns ブロック定義
 */
const setCursorVisibility = (visibility) => ({
  type: jsPsychCallFunction,
  func: () => { document.body.style.cursor = visibility ? 'auto' : 'none'; },
});

/**
 * 画像ファイルのデータを事前にロードするブロック定義を生成します。
 * @param  {...string} paths 画像ファイルのパス
 * @returns ブロック定義
 */
 const preloadImages = (...paths) => ({
  type: jsPsychPreload,
  images: paths,
  message: '<p style="font-size: 2vmin; text-align: center;">ファイルを読み込んでいます。</p>',
  show_progress_bar: true,
});

/**
 * 課題の説明文を表示するブロック定義を生成します。
 * @returns ブロック定義
 */
const showTaskInstruction = (settings) => ({
  type: jsPsychInstructions,
  pages: [
    // 1 ページ目
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    'この課題では、注意について測定をします。<br>' +
    '<br>' +
    '画面上に左または右を指す矢印が表示されます。<br>' +
    '<br>' +
    '場合によって、矢印の左側と右側に 2 個ずつ矢印が表示されることがあります。<br>' +
    'それらの矢印は、中央の矢印と同じ方向を指している場合とそうでない場合があります。<br>' +
    '<br></p>' +
    '<p style="text-align: center; width: 800px;">' +
    `<img src="${settings.images.llrll.path}" width="80%" height="80%"></img></p>` +
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    '<br>' +
    '<br>' +
    '矢印が表示されたら、<font color="red">中央の矢印の指す方向</font>を回答してください。<br>' +
    '(上記の例では、赤線で囲った中央の矢印の指している「右」と回答します。)<br>' +
    '<br></p>' +
    '<div style="position: absolute; left:80%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '進む： スペースキー</div>',

    // 2 ページ目
    '<p style="text-align: center; width: 800px;">' +
    `<img src="${settings.images.lllll.path}" width="80%" height="80%"></img></p>` +
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    `中央の矢印が左を指している場合は、'${settings.responseKey.left}' キーを押してください。<br>` +
    '<br>' +
    '<br>' +
    '<br></p>' +
    '<p style="text-align: center; width: 800px;">' +
    `<cemter><img src="${settings.images.llrll.path}" width="80%" height="80%"></img></center></p>` +
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    `中央の矢印が右を指している場合は、'${settings.responseKey.right}' キーを押してください。<br>` +
    '<br>' +
    '<br>' +
    'キー押しにかかる時間と正誤を記録しますので、<font color="red">できるだけ早く正確に</font>キーを押してください。</p>' +
    `<div style="position: absolute; left:${settings.drawingInfo.keyReminder.left.position.x}; ` +
    `top: ${settings.drawingInfo.keyReminder.left.position.y}; transform: translate(-50%, -50%);` +
    `font-size: ${calculateFontSize(settings.drawingInfo.keyReminder.left.size,
      Math.min(document.documentElement.clientWidth, document.documentElement.clientHeight), 22)}px;` +
    `color: ${settings.drawingInfo.keyReminder.left.color};">${settings.drawingInfo.keyReminder.left.text}</div>` +
    `<div style="position: absolute; left:${settings.drawingInfo.keyReminder.right.position.x}; ` +
    `top: ${settings.drawingInfo.keyReminder.right.position.y}; transform: translate(-50%, -50%);` +
    `font-size: ${calculateFontSize(settings.drawingInfo.keyReminder.left.size,
      Math.min(document.documentElement.clientWidth, document.documentElement.clientHeight), 22)}px;` +
    `color: ${settings.drawingInfo.keyReminder.right.color};">${settings.drawingInfo.keyReminder.right.text}</div>` +
    '<div style="position: absolute; left:20%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '戻る： \'B\' キー</div>' +
    '<div style="position: absolute; left:80%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '進む： スペースキー</div>',

    // 3 ページ目
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    '画面の中央には＋マークが表示され、矢印は＋マークの上または下に表示されます。<br>' +
    '<br>' +
    '課題中は出来るだけ＋マークに注意を固定するようにしてください。<br>' +
    '<br>' +
    '<br>' +
    '<br></p>' +
    '<p style="text-align: center; width: 800px;">' +
    `<img src="${settings.images.fixation.path}" width="60%" height="60%"></img></p>` +
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    '<br>' +
    '<br>' +
    '<br>' +
    '</p>' +
    '<div style="position: absolute; left:20%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '戻る： \'B\' キー</div>' +
    '<div style="position: absolute; left:80%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '進む： スペースキー</div>',

    // 4 ページ目
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    '矢印が表示される直前に黒い星マークが点滅することがあります。' +
    '<br>' +
    'これらの星は、矢印が表示される場所を示しています。' +
    '<br>' +
    '<br></p>' +
    '<p style="text-align: left; width: 800px;">' +
    `<img src="${settings.images.cue.path}" width="90%" height="90%"></img></p>` +
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    '<br>' +
    '星マークが＋マークの中央または上下両方に表示された場合は、矢印がまもなく表示されることを示します。<br>' +
    '<br>' +
    '星マークが＋マークの上または下に表示された場合は、矢印がまもなく表示されることと、表示される場所の両方を示します。' +
    '<br>' +
    '<br>' +
    '注意は常に＋マークに固定するようにしますが、星マークが表示されたときはその場所に注意を向けてもかまいません。</p>' +
    '<div style="position: absolute; left:20%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '戻る： \'B\' キー</div>' +
    '<div style="position: absolute; left:80%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '進む： スペースキー</div>',

    // 5 ページ目
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
    'この課題は 4 つのセクションで構成されています。<br>' +
    '<br>' +
    '最初に練習が行われます。所要時間は約 2 分です。<br>' +
    '<br>' +
    '残りの 3 つのセクションでは本番の課題が行われます。各セクションの所要時間は約 5 分です。' +
    '各セクションの後に「休憩を取ってください」というメッセージが表示され、短い休憩時間が取られます。<br>' +
    '<br>' +
    //'課題全体の所要時間は約 20 分です。</p>' +
    '<br>' +
    '<br>' +
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: center; width: 800px;">' +
    'スペースキーを押すと練習課題に進みます。</p>' +
    '<br>' +
    '<br>' +
    '<div style="position: absolute; left:20%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '戻る： \'B\' キー</div>' +
    '<div style="position: absolute; left:80%; top: 90%; transform: translate(-50%, -50%); font-size: 2vmin;">' +
    '進む： スペースキー</div>',
  ],
  key_forward: ' ',
  key_backward: 'B',
});

/**
 * 練習課題の結果を表示するブロック定義を生成します。
 * @param {string} title セクション タイトル
 * @returns ブロック定義
 */
const showPracticeResult = (title) => ({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '',
  choices: 'ALL_KEYS',
  on_start: (trial) => {
    const practice_trials = jsPsych.data.get().filter({name: `flanker trial${title ? ` (${title})` : ''}`});
    const correct_trials = practice_trials.filter({correct: true});
    const failure_trial = practice_trials.filter({correct: false});
    const correct_count = correct_trials.count();
    const trial_count = correct_count + failure_trial.count();
    const response_times = practice_trials.filterCustom((trial) => trial.rt != null).select('rt');
    trial.stimulus =
      '<p style="font-size: 2vmin; line-height: 1.8em; text-align: left; width: 800px;">' +
      '以上で練習用課題は終了です。<br>' +
      '<br>' +
      `正答率: ${Math.round(correct_count/trial_count * 1000) / 10} %<br>` +
      `キー押しにかかる平均時間: ${Math.round(response_times.mean())} ミリ秒<br>` +
      '<br>' +
      'これから、本番の課題が実施されます。<br>' +
      '本番では反応時間や正誤のフィードバックはありません。<br>' +
      '<br>' +
      '本番の課題は 3 つのセクションで構成されています。各セクションの所要時間は約 5 分で、合計の所要時間は約 15 分です。<br>' +
      '<br>' +
      '<br></p>';
  }
});

/**
 * セクション情報を表示するブロック定義を生成します。
 * @param {*} index セクション番号
 * @returns ブロック定義
 */
const showSectionInformation = (index) => ({
  type: jsPsychHtmlKeyboardResponse,
  stimulus:
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: center; width: 800px;">' +
    `次の課題は ${index + 1} 回目の課題です。<br>` +
    '<br>' +
    '課題を始める前に必要に応じて休憩を取り、準備ができたら開始してください。<br>' +
    '<br>' +
    '<br>' +
    '<br>' +
    'スペースキーを押すと課題が始まります。</p>',
  choices: ' ',
});

/**
 * 試行の準備を促す画面を表示するブロック定義を生成します。
 * @param {object} settings 設定オブジェクト
 * @returns ブロック定義
 */
const showGetReady = (settings) => ({
  type: jsPsychHtmlKeyboardResponse,
  stimulus:
    '<p style="font-size: 2vmin; line-height: 1.8em; text-align: center; width: 800px;">' +
    '課題が始まります。<br>' +
    '<br>' +
    `左手の人差し指を '${settings.responseKey.left}' キーに、` +
    `右手の人差し指を '${settings.responseKey.right}' キーにおいてください。` +
    '<br>' +
    '<br>' +
    '準備ができたら，スペースキーを押して始めてください。</p>',
  choices: ' ',
  //response_ends_trial: True,
  //trial_duration: settings.duration.ready,
});

/**
 * 1 回目の固視点呈示を表すブロック定義を生成します。
 * @returns ブロック定義
 */
const showFirstFixation = () => showImagesAndTexts(showFixation('first_fixation'));

/**
 * 2 回目の固視点呈示を表すブロック定義を生成します。
 * @returns ブロック定義
 */
const showSecondFixation = () => showImagesAndTexts(showFixation('second_fixation'));

/**
 * 試行後の固視点呈示を表すブロック定義を生成します。
 * @returns ブロック定義
 */
const showPostTrialFixation = () => showImagesAndTexts(showFixation('post_trial'));

/**
 * 試行後の固視点呈示 (フィードバックあり) を表すブロック定義を生成します。
 * @returns ブロック定義
 */
const showPostTrialFixationWithFeedback =
  () => showImagesAndTexts(showFeedback(showFixation('post_trial')));

/**
 * フィードバックを表示するためのラッパーです。
 * @param {object} trial ラップする試行定義
 * @returns ブロック定義
 */
const showFeedback = (trial) => {
  const feedback = [];  // この配列はエンクロジャーによりブロック定義に保持されます。
  const {
    stimulus,
    trial_duration,
    on_start: onStart,
    ...otherOptions
  } = trial;

  return {
    ...otherOptions,
    stimulus: () => [...stimulus(), ...feedback],
    trial_duration: trial_duration,
    on_start: (trial) => {
      // 必要なパラメーターを読み込みます。
      const settings = jsPsych.timelineVariable('settings');
      const data = jsPsych.data.getLastTimelineData().last(1).values()[0];

      // フィードバックを格納する配列を初期化します。
      feedback.splice(0);
      // 正解、不正解を表示します。
      if (data.correct) {
        feedback.push(settings.drawingInfo.feedback.correct);
      } else {
        feedback.push(settings.drawingInfo.feedback.failure);
      }
      // 応答時間を表示します。
      const responseText = {...settings.drawingInfo.feedback.response};
      responseText.text = responseText.text.replace('%response_time%', String(data.rt ? data.rt : '－'));
      feedback.push(responseText);

      // オリジナルの on_start を呼び出します。
      onStart(trial);

      // 表示時間が設定値に満たない場合は設定値に更新します。
      if (trial_duration < settings.duration.feedback){
        trial.trial_duration = settings.duration.feedback;
      }
    },
  };
};

/**
 * 固視点の呈示を表すブロック定義を生成します。
 * @param {string} fixationType 固視点呈示の種別
 * @returns ブロック定義
 */
const showFixation = (fixationType) => {
  const drawingInfos = [];  // この配列はエンクロジャーによりブロック定義に保持されます。
  const propertyNameMap = {
    first_fixation: 'firstFixation',
    second_fixation: 'secondFixation',
  };
  let duration = 0;
  return {
    stimulus: () => drawingInfos,
    choices: 'NO_KEYS',
    data: {
      name: fixationType,
    },
    on_start: (trial) => {
      const settings = jsPsych.timelineVariable('settings');
      drawingInfos.splice(0);
      drawingInfos.push(settings.drawingInfo.fixation);
      if (fixationType in propertyNameMap) {
        const propertyName = propertyNameMap[fixationType];
        duration = getDurationValue(settings.duration[propertyName]);
        settings.variables.duration[propertyName] = duration;
        trial.trial_duration = duration;
      } else {
        const totalDuration = settings.duration.total;
        const firstFixation = settings.variables.duration.firstFixation;
        const cueDuration = settings.variables.duration.cue;
        const secondFixation = settings.variables.duration.secondFixation;
        const trialDuration = settings.variables.duration.trial;
        duration = totalDuration - firstFixation - cueDuration - secondFixation - trialDuration;
        trial.trial_duration = duration;
      }
    },
    on_finish: (data) => {
      data.duration = duration;
    },
  };
};

/**
 * キュー刺激の表示を表すブロック定義を生成します。
 * @returns ブロック定義
 */
const showCueStimulus = () => {
  const drawingInfos = [];  // この配列はエンクロジャーによりブロック定義に保持されます。
  let duration = 0;
  return showImagesAndTexts({
    stimulus: () => drawingInfos,
    choices: 'NO_KEYS',
    data: {
      name: 'cue'
    },
    on_start: (trial) => {
      // 必要なパラメーターを読み込みます。
      const settings = jsPsych.timelineVariable('settings');
      const cueType = jsPsych.timelineVariable('cue_type');

      // 描画設定を登録します。
      drawingInfos.splice(0);
      switch (cueType) {
        case 'no cue':
          drawingInfos.push(settings.drawingInfo.fixation);
          break;
        case 'center cue':
          drawingInfos.push(
            settings.drawingInfo.cue.center,
            settings.drawingInfo.fixation
          );
          break;
        case 'double cue':
          drawingInfos.push(
            settings.drawingInfo.cue.upper,
            settings.drawingInfo.cue.lower,
            settings.drawingInfo.fixation
          );
          break;
        case 'spacial cue':
          const position = jsPsych.timelineVariable('flanker_position');
          drawingInfos.push(
            settings.drawingInfo.cue[position],
            settings.drawingInfo.fixation
          );
          break;
        default:
          // 通常ここには到達しません。
          console.log(`不正な cue_type が与えられました。(cue_type: ${cueType})`);
          break;
      }

      // その他のオプションを設定します。
      duration = getDurationValue(settings.duration.cue);
      trial.trial_duration = duration;
      settings.variables.duration.cue = duration;
    },
    on_finish: (data) => {
      data.type = jsPsych.timelineVariable('cue_type');
      data.duration = duration;
    },
  });
};

/**
 * フランカー試行を表すブロック定義を生成します。
 * @param {string} title セクション タイトル
 * @returns ブロック定義
 */
const flankerTrial = (title) => {
  const drawingInfos = [];
  let duration = 0;
  return showImagesAndTexts({
    stimulus: () => drawingInfos,
    data: {
      name: `flanker trial${title ? ` (${title})` : ''}`,
    },
    on_start: (trial) => {
      // 必要なパラメーターを読み込みます。
      const settings = jsPsych.timelineVariable('settings');
      const flankerType = jsPsych.timelineVariable('flanker_type');
      const direction = jsPsych.timelineVariable('flanker_direction');
      const position = jsPsych.timelineVariable('flanker_position');
      const arrows = settings.drawingInfo.arrow;
      const positions = settings.drawingInfo.arrow.position;

      // 固視点とターゲットを登録します。
      drawingInfos.splice(0);
      drawingInfos.push(settings.drawingInfo.fixation);
      drawingInfos.push({ ...arrows[direction], position: positions[position].target });

      // フランカーを登録します。
      if (flankerType !== 'neutral') {
        const flankerDirection = flankerType === 'congurent' ?
          direction : direction === 'left' ? 'right' : 'left';
        drawingInfos.push(...positions[position].flanker.map((flankerPosition) => ({
          ...arrows[flankerDirection],
          position: flankerPosition,
        })));
      }

      // その他のオプションを設定します。
      trial.choices = Object.values(settings.responseKey);
      duration = getDurationValue(settings.duration.trial);
      trial.trial_duration = duration;
      settings.variables.duration.trial = duration;
    },
    on_finish: (data) => {
      const settings = jsPsych.timelineVariable('settings');
      const flankerType = jsPsych.timelineVariable('flanker_type');
      const direction = jsPsych.timelineVariable('flanker_direction');
      const position = jsPsych.timelineVariable('flanker_position');
      data.type = `${flankerType} (${direction}, ${position})`;
      data.correct = jsPsych.pluginAPI.compareKeys(data.response, settings.responseKey[direction]);
      if (data.rt !== null) {
        settings.variables.duration.trial = data.rt;
      }
      settings.variables.count++;
    },
  });
};

/**
 * 休憩を表すブロック定義を生成します。
 * @returns ブロック定義
 */
const takeBrake = () => ({
  timeline: [{
    type: jsPsychCanvasKeyboardResponse,
    choices: 'NO_KEYS',
    stimulus: () => {},
    data: {
      name: 'break time',
    },
    on_start: (trial) => {
      const settings = jsPsych.timelineVariable('settings');
      trial.trial_duration = settings.duration.intermission;
    },
    on_finish: (data) => {
      const settings = jsPsych.timelineVariable('settings');
      data.duration = settings.duration.intermission;
    },
  }],
  conditional_function: () => {
    const settings = jsPsych.timelineVariable('settings');
    return settings.intermissionTime.includes(settings.variables.count);
  },
});

/**
 * 練習用の Attention Networks 課題を表すブロック定義を生成します。
 * @param {object} settings 設定オブジェクト
 * @returns ブロック定義
 */
const doPractice = (settings) => {
  const title = 'practice';

  // 試行シーケンスを生成します。
  const trialSequence = prepareTrialSequence(settings, 24);

  // ブロック定義として返します。
  return {
    timeline: [
      showGetReady(settings),
      {
        timeline: [
          showFirstFixation(),
          showCueStimulus(),
          showSecondFixation(),
          flankerTrial(title),
          showPostTrialFixationWithFeedback(),
        ],
        timeline_variables: trialSequence,
      },
      showPracticeResult(title),
    ],
  }
};

/**
 * 試行を指定回数繰り返します。
 * @param {number} count 繰り返し回数
 * @param  {...object} trials 繰り返し対象の試行、または試行生成関数
 * @returns ブロック定義
 */
const repeat = (count, ...trials) => {
  if (typeof count !== 'number' || count <= 0) count = 1;
  return {
    timeline: [...Array(Math.floor(count))].map((_, index) => ({
      timeline: trials.map((trial) =>
        typeof trial === 'function' ? trial(index) : {...trial}),
      })),
  };
};

/**
 * 一連の Attention Networks 課題を表すブロック定義を生成します。
 * @param {object} settings 設定オブジェクト
 * @param {string} index 試行番号
 * @returns ブロック定義
 */
const doAttentionNetworksTask = (settings, index) => {
  // セクション タイトルを生成します。
  const title = `trial_${index + 1}`;

  // 試行シーケンスを生成します。
  const trialSequence = prepareTrialSequence(settings);

  // ブロック定義として返します。
  return {
    timeline: [
      showSectionInformation(index),
      showGetReady(settings),
      {
        timeline: [
          showFirstFixation(),
          showCueStimulus(),
          showSecondFixation(),
          flankerTrial(title),
          showPostTrialFixation(),
        ],
        timeline_variables: trialSequence,
      }
    ]
  }
};

/**
 * 課題の終了文を表示するブロック定義を生成します。
 * @returns 課題の終了文表示を表すブロック定義
 */
const showEndInstruction = () => ({
  type: jsPsychInstructions,
  pages: [
    '<p style="font-size: 22px; line-height: 1.8em; text-align: left; width: 800px;">' +
    'この課題は終了です。キーボードのキーをどれか押すと、結果が保存されて，次の課題に進みます',
  ],
  key_forward: ' ',
  key_backward: 'B',
});

/**
 * 画面のフルスクリーン表示を解除するブロック定義を生成します。
 * @returns フルスクリーン表示を解除するブロック定義
 */
 const cancelFullScreen = () => ({
  type: jsPsychFullscreen,
  fullscreen_mode: false,
});


////////////////////////////////////////
//// 関数の定義

/**
 * 設定情報を格納したオブジェクトを生成します。
 * @returns 設定オブジェクト
 */
 const prepareSettings = () => {

  // ユーザー定義の設定を取得します。
  const userSettings = getUserDefinedSettings();

  // ディレクトリのパスを取得します。
  const imageDirectory = userSettings.imageDirectory.endsWith('/') ?
    userSettings.imageDirectory : userSettings.imageDirectory + '/';

  // 画像ファイルのパスを作成します。
  const cueImagePath = imageDirectory + userSettings.cue.image;
  const cueSize = { w: userSettings.cue.size, h: userSettings.cue.size };
  const leftArrowImagePath = imageDirectory + userSettings.flanker.direction.left.image;
  const rightArrowImagePath = imageDirectory + userSettings.flanker.direction.right.image;
  const arrowSize = { w: userSettings.flanker.size, h: userSettings.flanker.size };
  const images = {};
  Object.keys(userSettings.instruction.images).map((key) => {
    images[key] = { path: imageDirectory + userSettings.instruction.images[key].image };
  });

  // 不正な値と重複を除去します。
  const cueTypes = ['no cue', 'center cue', 'double cue', 'spacial cue']
    .filter((type) => userSettings.cue.type.includes(type));
  const flankerTypes = ['neutral', 'congurent', 'incongruent']
    .filter((type) => userSettings.flanker.type.includes(type));

  // 設定オブジェクトを作成して返します。
  return {
    variables: {
      count: 0,
      duration: {
        firstFixation: 0,
        cue: 0,
        secondFixation: 0,
        trial: 0,
        postTrial: 0,
      }
    },
    drawingInfo: {
      fixation: {
        text: '+',
        font: 'Arial',
        position: userSettings.fixation.position,
        size: userSettings.fixation.size,
      },
      cue: {
        center: {
          path: cueImagePath,
          position: userSettings.fixation.position,
          size: cueSize,
        },
        upper: {
          path: cueImagePath,
          position: userSettings.flanker.position.upper.target,
          size: cueSize,
        },
        lower: {
          path: cueImagePath,
          position: userSettings.flanker.position.lower.target,
          size: cueSize,
        },
      },
      arrow: {
        left: {
          path: leftArrowImagePath,
          size: arrowSize,
        },
        right: {
          path: rightArrowImagePath,
          size: arrowSize,
        },
        position: userSettings.flanker.position,
      },
      keyReminder: {
        left: {
          ...userSettings.keyReminder.left,
          text: userSettings.keyReminder.left.text.replace('%KEY%', userSettings.flanker.responseKey.left)
        },
        right: {
          ...userSettings.keyReminder.right,
          text: userSettings.keyReminder.right.text.replace('%KEY%', userSettings.flanker.responseKey.right)
        },
      },
      feedback: userSettings.practice.feedback,
    },
    duration: {
      ready: userSettings.readyDuration,
      firstFixation: userSettings.fixation.duration1,
      cue: userSettings.cue.duration,
      secondFixation: userSettings.fixation.duration2,
      trial: userSettings.flanker.duration,
      total: userSettings.totalTrialDuration,
      feedback: userSettings.practice.feedback.duration,
    },
    images: images,
    cueTypes: cueTypes,
    flankerTypes: flankerTypes,
    responseKey: userSettings.flanker.responseKey,
    repetitions: userSettings.repetitions,
  };
}

/**
 * 各試行をランダムに繰り返す配列を生成します。
 * @param {object} settings 設定オブジェクト
 * @param {int} count 試行回数
 * @returns 試行情報の配列
 */
const prepareTrialSequence = (settings, count) => {
  // 必要な情報を設定オブジェクトから読み取ります。
  const { position: positions, ...arrows } = settings.drawingInfo.arrow;
  const cueTypes = settings.cueTypes;
  const flankerTypes = settings.flankerTypes;
  const repetitions = settings.repetitions;

  // 組み合わせる条件を定義します。
  const factors = {
    cue_type: cueTypes,
    flanker_type: flankerTypes,
    flanker_direction: Object.keys(arrows),
    flanker_position: Object.keys(positions),
  }

  // 各条件の組み合わせをすべて生成し、ランダムに並べます。
  const trialVariables = jsPsych.randomization.factorial(factors, repetitions);

  // 各要素に設定情報を付与します。
  trialVariables.forEach((variable) => { variable.settings = settings; });

  // 試行回数が設定されている場合は、先頭から指定された要素数だけ切り出して返します。
  if (typeof(count) === 'number' && 0 < count && count < trialVariables.length) {
    return trialVariables.slice(0, count);
  } else {
    return trialVariables;
  }
};

/**
 * 表示期間を取得します。
 * duration に配列が与えられた場合は、その中からランダムに選択されます。
 * @param {number|number[]} duration 表示期間を表す数値または数値配列
 * @param {number} defaultValue 既定値
 * @returns 表示期間を表す数値
 */
const getDurationValue = (duration, defaultValue) => {
  if (typeof duration === 'number') {
    return duration;
  } else if (Array.isArray(duration)) {
    return jsPsych.randomization.sampleWithReplacement(duration, 1)[0];
  } else {
    return defaultValue;
  }
};

/**
 * 設定オブジェクトから画像ファイルのパスを抽出します。
 * @param {object} settings 設定オブジェクト
 * @returns 画像ファイルのパス
 */
const extractImagePath = (settings) => new Set(extractProperties(settings, ['path']));

/**
 * オブジェクトから指定されたプロパティの値を取得します。
 * @param {object} obj オブジェクト
 * @param {string[]} properties プロパティ名
 */
function* extractProperties(obj, properties) {
  if (typeof obj === 'object') {
    if (Array.isArray(obj)) {
      for (const item of obj) {
        yield* extractProperties(item, properties);
      }
    } else if (obj === null) {
      // 何もしません。
    } else {
      for (const key of Object.keys(obj)) {
        if (properties.includes(key)) {
          if (Array.isArray(obj[key])) {
            for (const item of obj[key]) {
              yield item;
            }
          } else {
            yield obj[key];
          }
        } else {
          yield* extractProperties(obj[key], properties);
        }
      }
    }
  }
}


////////////////////////////////////////
//// カスタム ブロックの定義

/**
 * 複数の画像やテキストを刺激として表示することの出来る
 * ブロック定義を生成します。
 * @param {object} trialBase 基本試行情報
 * @returns ブロック定義
 */
const showImagesAndTexts = (trialBase) => {
  const {
    type,
    stimulus,
    on_start,
    ...Options
  } = trialBase;
  return {
    type: jsPsychCanvasKeyboardResponse,
    stimulus: (canvas) => drawCanvas(canvas, stimulus),
    ...Options,
    on_start: (trial) => {
      setCanvasSize(trial);
      on_start && on_start(trial);
    },
  };
};

/**
 * Canvas 要素のサイズを設定します。
 * @param {object} trial 試行定義
 */
const setCanvasSize = (trial) => {
  // キャンバスのサイズを画面サイズの 95% に設定します。
  // これは 'jspsych-content' コンテナの幅が スクリーンの 95% に制限されているためです。
  // また Canvas 要素の下部にも若干のマージンが挿入されるため、高さも 95% に制限しています。
  const width = document.documentElement.clientWidth * 0.95;
  const height = document.documentElement.clientHeight * 0.95;
  trial.canvas_size = [height, width];
};

/**
 * キャンバスに文字や画像を描画します。
 * @param {Canvas} canvas Canvas 要素
 * @param {object} drawingInfos 描画情報
 */
const drawCanvas = (canvas, drawingInfos) => {
  // drawingInfos として関数が与えられた場合は実行します。
  if (typeof drawingInfos === 'function') drawingInfos = drawingInfos();

  // 配列で無い場合は配列に変換します。
  if (!Array.isArray(drawingInfos)) drawingInfos = [drawingInfos];

  // キャンバスのコンテキストを取得します。
  const context = canvas.getContext('2d');
  const sizeInfo = getSize(canvas);

  // デバッグ用に Canvas 要素の背景パネルを描画します。
  // drawCanvasBackground(context, 'green');

  for (const drawingObject of drawingInfos) {
    // 画像を表示します。
    drawingObject?.path && drawImage(context, drawingObject, sizeInfo);
    drawingObject?.text && drawText(context, drawingObject, sizeInfo);
  }
};

/**
 * キャンバスに画像を描画します。
 * @param {CanvasRenderingContext2D} context 描画コンテキスト
 * @param {object} drawingInfo 描画情報
 * @param {object} sizeInfo キャンバスのサイズ情報
 */
const drawImage = (context, drawingInfo, sizeInfo) => {
  // パラメーターを取得します。
  const { marginLeft, marginTop, screenWidth, screenHeight, standardLength } = sizeInfo;
  const path = drawingInfo.path;
  const position = drawingInfo.position;
  const size = drawingInfo.size;

  // 画像を描画します。
  const image = new Image();
  image.src=path;
  image.onload = () => {
    const x = parseValue(position?.x, screenWidth, screenWidth / 2) - marginLeft;
    const y = parseValue(position?.y, screenHeight, screenHeight / 2) - marginTop;
    const { w, h } = calculateImageSize(size, standardLength, image.naturalWidth, image.naturalHeight, true);
    context.drawImage(image, x - w / 2, y - h / 2, w, h);
  };
};

/**
 * キャンバスに文字を描画します。
 * @param {CanvasRenderingContext2D} context 描画コンテキスト
 * @param {object} drawingInfo 描画情報
 * @param {object} sizeInfo キャンバスのサイズ情報
 */
const drawText = (context, drawingInfo, sizeInfo) => {
  // パラメーターを取得します。
  const { marginLeft, marginTop, screenWidth, screenHeight, standardLength } = sizeInfo;
  const { text, position, size, color, font = 'san-serif' } = drawingInfo;

  // 文字を描画します。
  const x = parseValue(position?.x, screenWidth, screenWidth / 2) - marginLeft;
  const y = parseValue(position?.y, screenHeight, screenHeight / 2) - marginTop;
  const fontSize = calculateFontSize(size, standardLength, 20);

  context.save();
  context.font = `${fontSize}px ${font}`;
  color && typeof color === 'string' && (context.fillStyle = color);
  context.textAlign = 'center';
  const { actualBoundingBoxAscent, actualBoundingBoxDescent } = context.measureText(text);
  const calibratedY = y + actualBoundingBoxAscent - (actualBoundingBoxAscent + actualBoundingBoxDescent) / 2
  context.fillText(text, x, calibratedY);

  // デバッグ用に描画位置とテキストのバウンディングボックスを描画します。
  // drawMarker(context, x, y);
  // drawBoundingBox(context, text, x, calibratedY);
  context.restore();
};

/**
 * キャンバスの指定位置に赤いマーカーを描画します。
 * @param {CanvasRenderingContext2D} context 描画コンテキスト
 * @param {number} x x 座標
 * @param {number} y y 座標
 */
const drawMarker = (context, x, y) => {
  context.save();
  context.beginPath();
  context.strokeStyle = "red";
  context.moveTo(x - 10, y);
  context.lineTo(x + 10, y);
  context.moveTo(x, y - 10);
  context.lineTo(x, y + 10);
  context.stroke();
  context.restore();
}

/**
 * キャンバスにテキストのバウンディング ボックスを描画します。
 * @param {CanvasRenderingContext2D} context 描画コンテキスト
 * @param {string} text 文字列
 * @param {number} x x 座標
 * @param {number} y y 座標
 */
const drawBoundingBox = (context, text, x, y) =>{
  context.save();
  const metrix = context.measureText(text);
  x = x - Math.abs(metrix.actualBoundingBoxLeft);
  y = y - metrix.actualBoundingBoxAscent;
  const w = metrix.actualBoundingBoxRight + Math.abs(metrix.actualBoundingBoxLeft);
  const h = metrix.actualBoundingBoxAscent + metrix.actualBoundingBoxDescent;
  context.beginPath();
  context.strokeStyle = "aqua";
  context.strokeRect(x, y, w, h);
  context.restore();
};

/**
 * キャンバスに指定された色の背景パネルを描画します。
 * @param {CanvasRenderingContext2D} context 描画コンテキスト
 * @param {string} color 背景色
 */
const drawCanvasBackground = (context, color) => {
    // キャンバスのサイズを取得します。
    const { clientWidth, clientHeight } =  context.canvas;
    context.save();
    context.beginPath();
    context.fillStyle = color;
    context.fillRect(0, 0, clientWidth, clientHeight);
    context.restore();
};

/**
 * キャンバスの描画に必要なサイズ情報を取得します。
 * @param {Canvas} canvas
 * @returns サイズ情報
 */
const getSize = (canvas) => {
  const { x: marginLeft, y: marginTop } = canvas.getBoundingClientRect();
  const { clientWidth: screenWidth, clientHeight: screenHeight } =  document.documentElement;
  const standardLength = Math.min(screenWidth, screenHeight);
  return {
    marginLeft: marginLeft,
    marginTop: marginTop,
    screenWidth: screenWidth,
    screenHeight: screenHeight,
    standardLength: standardLength,
  }
};

/**
 * 画像サイズを計算します。
 * @param {object} size サイズ情報
 * @param {number} standard 相対値からピクセルを計算するための基準値
 * @param {number} imageWidth 画像の幅 (ピクセル単位)
 * @param {number} imageHeight 画像の高さ (ピクセル単位)
 * @param {bool} keepAspect アスペクト比を維持するかどうか
 * @returns ピクセル単位のサイズ情報
 */
const calculateImageSize = (size, standard, imageWidth, imageHeight, keepAspect) => {
  const widthDefined = size?.w !== undefined;
  const heightDefined = size?.h !== undefined;
  if (widthDefined && heightDefined) {
    const w = parseValue(size.w, standard, imageWidth);
    const h = parseValue(size.h, standard, imageHeight);
    if (keepAspect === true) {
      if (w < h * imageWidth / imageHeight) {
        return { w: w, h: w * imageHeight / imageWidth};
      } else {
        return { w: h * imageWidth / imageHeight, h: h };
      }
    } else {
      return { w: w, h: h };
    }
  } else if (widthDefined) {
    const w = parseValue(size.w, standard, imageWidth);
    if (keepAspect === true) {
      return { w: w, h: w * imageHeight / imageWidth };
    } else {
      return { w: w, h: imageHeight };
    }
  } else if (heightDefined) {
    const h = parseValue(size.h, standard, imageHeight);
    if (keepAspect === true) {
      return { w: h * imageWidth / imageHeight, h: h };
    } else {
      return { w: imageWidth, h: h };
    }
  } else {
    return { w: imageWidth, h: imageHeight };
  }
};

/**
 * サイズ情報からピクセル単位のフォントサイズを計算します。
 * @param {string|number|object} size サイズ情報
 * @param {number} standard 相対値からピクセルを計算するための基準値
 * @param {number} defaultValue 規定値
 * @returns ピクセル単位のフォント サイズ
 */
const calculateFontSize = (size, standard, defaultValue) =>
  parseValue(size.h ? size.h : size.w ? size.w : size, standard, defaultValue);

/**
 * 指定された値を数値に変換します。値が '%' の付与された文字列で
 * 指定された場合は基準値に対する値が計算されます。
 * @param {number|string} value 値
 * @param {number} standard 基準値
 * @param {number} defaultValue 既定値
 * @returns 数値
 */
const parseValue = (value, standard, defaultValue) => {
  if (typeof value === 'number') {
    // 数値が与えられた場合はそのまま返します。
    return value;
  } else if (typeof value === 'string') {
    // 文字列が与えられた場合は数値への変換を試みます。
    const numberString = value.replace(/[^0-9\.]/g,"");
    const number = Number(numberString);
    if (numberString.length === 0 || Number.isNaN(number)) {
      // 変換出来なかった場合は既定値を返します。
      return defaultValue;
    } else if (value.endsWith('%')) {
      // 末尾に '%' が付与されている場合は基準値に対する相対値を返します。
      if (typeof standard === 'number') {
        return standard * number / 100;
      } else {
        // 基準値が与えられていない場合は規定値を返します。
        return defaultValue;
      }
    } else if (value.endsWith('pt')) {
      // 末尾に 'pt' が付与されている場合はピクセル数に変換します。
      return number * 96 / 72;
    } else if (value.endsWith('in')) {
      // 末尾に 'in' が付与されている場合はピクセル数に変換します。
      return number * 96;
    } else {
      // それ以外の場合は数値への変換結果を返します。
      return number;
    }
  } else {
    // それ以外のオブジェクトが与えられた場合は規定値を返します。
    return defaultValue;
  }
};


////////////////////////////////////////
//// 課題の実行

/**
 * 課題シーケンスです。
 * timeline 変数をグローバルに定義することにより、
 * jsPsych が定義された課題シーケンスを実行します。
 */
 const timeline = prepareTimeline();
