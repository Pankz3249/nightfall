// 夜幕剧社 · 本机播放器
(()=>{
'use strict';
"use strict";


// 夜幕剧社 · 角色和房间数据只决定自动选曲，播放状态保留在听众的设备上。
const tracks = [{
  id: 'ship',
  title: '浪花开派对',
  style: '热带舞曲',
  tempo: 124
}, {
  id: 'feast',
  title: '掌柜快跑',
  style: '民乐弹拨',
  tempo: 120
}, {
  id: 'paw',
  title: '猫步抢拍',
  style: '放克律动',
  tempo: 115
}, {
  id: 'crown',
  title: '满星加速',
  style: '街机迪斯科',
  tempo: 128
}, {
  id: 'fog',
  title: '雾夜来信',
  style: '原版悬疑',
  path: './fog-nocturne.mp3'
}].map(t => ({
  ...t,
  path: t.path || './music/' + t.id + '.mp3'
}));
const party = tracks.filter(t => t.id !== 'fog').map(t => t.id);
const lookup = k => tracks.find(t => t.id === k);
function theme(book) {
  if (!book) return party[0];
  if (lookup(book.bgm)) return book.bgm;
  return /欢乐|聚会|娱乐|派对|搞笑/.test(book.genre) ? party[0] : 'fog';
}
function next(k) {
  return party[(party.indexOf(k) + 1) % party.length];
}
function Player(React, jsxHelpers, Note, read, save, {
  book,
  notice
}) {
  const {
    useState,
    useRef,
    useEffect
  } = React;
  const base = theme(book);
  const [mode, setMode] = useState(() => {
    const k = read('bgm-mode', 'auto');
    return k === 'party' || lookup(k) ? k : 'auto';
  });
  const [volume, setVolume] = useState(() => {
    let n = read('bgm-vol', 43);
    return Number.isInteger(n) && n >= 0 && n <= 100 ? n : 43;
  });
  const [id, setId] = useState(() => lookup(mode) ? mode : mode === 'party' && base === 'fog' ? party[0] : base);
  const [status, setStatus] = useState('idle'),
    [opened, show] = useState(false);
  const audio = useRef(null),
    root = useRef(null),
    expand = useRef(null),
    intent = useRef(false),
    rev = useRef(0);
  const current = useRef(id),
    loaded = useRef(null),
    did = useRef(false),
    latest = useRef(null);
  const now = lookup(id),
    playing = status === 'playing' || status === 'loading';
  const mix = mode === 'party' || mode === 'auto' && base !== 'fog';
  function setLevel(v) {
    try {
      audio.current.volume = v / 100;
    } catch {}
  }
  function start(track, manual = false) {
    did.current = true;
    const a = audio.current;
    if (!a) return;
    if (manual) save('music', true);
    intent.current = true;
    const n = ++rev.current;
    setStatus('loading');
    if (current.current !== track) {
      current.current = track;
      setId(track);
    }
    if (loaded.current !== track || a.error) {
      loaded.current = track;
      a.src = lookup(track).path;
    }
    setLevel(volume);
    function fail() {
      if (n !== rev.current) return;
      intent.current = false;
      setStatus('failed');
      if (manual) notice('音乐未能播放，请点重试');
    }
    try {
      Promise.resolve(a.play()).then(() => {
        if (n === rev.current && intent.current) setStatus('playing');
      }, fail);
    } catch {
      fail();
    }
  }
  function pause() {
    did.current = true;
    intent.current = false;
    ++rev.current;
    audio.current?.pause();
    save('music', false);
    setStatus('idle');
  }
  function toggle() {
    if (intent.current) pause();else start(current.current, true);
  }
  function move(k) {
    if (k === current.current) return;
    if (intent.current) start(k);else {
      current.current = k;
      setId(k);
      setStatus('idle');
    }
  }
  function choose(setting) {
    setMode(setting);
    save('bgm-mode', setting);
    const k = lookup(setting) ? setting : setting === 'auto' ? base : party.includes(id) ? id : party[0];
    start(k, true);
  }
  function skip() {
    if (!mix) {
      save('bgm-mode', 'party');
      setMode('party');
    }
    start(next(current.current), true);
  }
  latest.current = () => start(current.current);
  useEffect(() => {
    const first = e => {
      if (!did.current && !root.current?.contains(e.target) && read('music', true)) latest.current();
    };
    const a = audio.current;
    document.addEventListener('click', first, {
      capture: true,
      once: true
    });
    return () => {
      document.removeEventListener('click', first, true);
      intent.current = false;
      ++rev.current;
      a?.pause();
    };
  }, []);
  useEffect(() => {
    if (mode !== 'auto') return;
    if (!book && party.includes(current.current)) return;
    move(base);
  }, [book?.id, base, mode]);
  useEffect(() => {
    if (!opened) return;
    const outside = e => {
      if (!root.current?.contains(e.target)) show(false);
    };
    const escape = e => {
      if (e.key === 'Escape') {
        show(false);
        expand.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [opened]);
  const action = playing ? '暂停音乐' : status === 'failed' ? '重试音乐' : '播放音乐';
  const modeText = mode === 'auto' ? '跟随游戏' : mode === 'party' ? '聚会轮播' : '单曲循环';
  const wave = /*#__PURE__*/(0, jsxHelpers.jsxs)("span", {
    className: "wave",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0, jsxHelpers.jsx)("i", {}), /*#__PURE__*/(0, jsxHelpers.jsx)("i", {}), /*#__PURE__*/(0, jsxHelpers.jsx)("i", {}), /*#__PURE__*/(0, jsxHelpers.jsx)("i", {})]
  });
  return /*#__PURE__*/(0, jsxHelpers.jsxs)("div", {
    className: "nf-juke",
    ref: root,
    children: [/*#__PURE__*/(0, jsxHelpers.jsx)("audio", {
      ref: audio,
      playsInline: true,
      preload: "none",
      loop: !mix,
      onEnded: () => {
        if (intent.current && mix) start(next(current.current));
      },
      onPlaying: e => {
        if (intent.current && !e.currentTarget.paused) setStatus('playing');
      },
      onPause: e => {
        const a = e.currentTarget;
        if (a.paused && !a.ended && intent.current && status === 'playing') {
          intent.current = false;
          ++rev.current;
          setStatus('idle');
        }
      },
      onError: e => {
        if (e.currentTarget.error && intent.current) {
          ++rev.current;
          intent.current = false;
          setStatus('failed');
        }
      }
    }), /*#__PURE__*/(0, jsxHelpers.jsxs)("div", {
      className: 'nf-juke-toggle' + (playing ? ' active' : ''),
      children: [/*#__PURE__*/(0, jsxHelpers.jsxs)("button", {
        className: 'music ' + (playing ? 'on' : ''),
        type: "button",
        "aria-pressed": playing,
        title: action + ' · ' + now.title,
        "aria-label": action,
        onClick: toggle,
        children: [playing ? wave : /*#__PURE__*/(0, jsxHelpers.jsx)(Note, {}), /*#__PURE__*/(0, jsxHelpers.jsx)("span", {
          className: "music-label",
          children: playing ? now.title : action
        })]
      }), /*#__PURE__*/(0, jsxHelpers.jsx)("button", {
        className: "nf-juke-expand",
        ref: expand,
        type: "button",
        "aria-label": "\u80CC\u666F\u97F3\u4E50\u6B4C\u5355",
        "aria-expanded": opened,
        title: "\u6B4C\u5355\u4E0E\u97F3\u91CF",
        onClick: () => show(!opened),
        children: /*#__PURE__*/(0, jsxHelpers.jsxs)("svg", {
          viewBox: "0 0 20 20",
          width: "17",
          height: "17",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.7",
          strokeLinecap: "round",
          "aria-hidden": "true",
          children: [/*#__PURE__*/(0, jsxHelpers.jsx)("path", {
            d: "M2 5h15M2 10h9M2 15h6M16 10v5"
          }), /*#__PURE__*/(0, jsxHelpers.jsx)("circle", {
            cx: "14.2",
            cy: "15.4",
            r: "2"
          })]
        })
      })]
    }), opened && /*#__PURE__*/(0, jsxHelpers.jsxs)("section", {
      className: "nf-playlist",
      "aria-label": "\u80CC\u666F\u97F3\u4E50",
      children: [/*#__PURE__*/(0, jsxHelpers.jsxs)("div", {
        className: "nf-trackhead",
        children: [/*#__PURE__*/(0, jsxHelpers.jsxs)("div", {
          children: [/*#__PURE__*/(0, jsxHelpers.jsxs)("small", {
            children: [status === 'failed' ? '请点击重试' : !playing ? '已暂停' : status === 'loading' ? '加载中' : '正在播放', "\u3000\xB7\u3000", modeText]
          }), /*#__PURE__*/(0, jsxHelpers.jsx)("strong", {
            children: now.title
          })]
        }), /*#__PURE__*/(0, jsxHelpers.jsx)("button", {
          type: "button",
          className: "nf-j-play",
          "aria-label": playing ? '暂停当前曲' : '播放当前曲',
          onClick: toggle,
          children: playing ? '暂停' : '播放'
        }), /*#__PURE__*/(0, jsxHelpers.jsx)("button", {
          type: "button",
          className: "nf-j-next",
          onClick: skip,
          "aria-label": "\u4E0B\u4E00\u9996\u805A\u4F1A\u66F2",
          title: "\u4E0B\u4E00\u9996\u805A\u4F1A\u66F2",
          children: "\u4E0B\u4E00\u9996"
        })]
      }), /*#__PURE__*/(0, jsxHelpers.jsx)("div", {
        className: "nf-modes",
        children: [['auto', '跟随游戏'], ['party', '聚会轮播'], ['single', '单曲循环']].map(([k, t]) => /*#__PURE__*/(0, jsxHelpers.jsx)("button", {
          type: "button",
          "aria-pressed": modeText === t,
          onClick: () => choose(k === 'single' ? id : k),
          children: t
        }, k))
      }), /*#__PURE__*/(0, jsxHelpers.jsx)("div", {
        className: "nf-songs",
        children: tracks.map((t, j) => /*#__PURE__*/(0, jsxHelpers.jsxs)("button", {
          type: "button",
          "aria-pressed": id === t.id,
          onClick: () => choose(t.id),
          title: '单曲循环 · ' + t.title,
          children: [/*#__PURE__*/(0, jsxHelpers.jsx)("em", {
            children: id === t.id && playing ? wave : '0' + (j + 1)
          }), /*#__PURE__*/(0, jsxHelpers.jsx)("b", {
            children: t.title
          }), /*#__PURE__*/(0, jsxHelpers.jsx)("small", {
            children: t.style
          })]
        }, t.id))
      }), /*#__PURE__*/(0, jsxHelpers.jsxs)("label", {
        className: "nf-volume",
        children: ["\u97F3\u91CF", /*#__PURE__*/(0, jsxHelpers.jsx)("input", {
          type: "range",
          "aria-label": "\u80CC\u666F\u97F3\u4E50\u97F3\u91CF",
          min: "0",
          max: "100",
          value: volume,
          onChange: e => {
            const v = Number(e.target.value);
            setLevel(v);
            setVolume(v);
            save('bgm-vol', v);
          }
        }), /*#__PURE__*/(0, jsxHelpers.jsxs)("span", {
          children: [volume, "%"]
        })]
      }), /*#__PURE__*/(0, jsxHelpers.jsxs)("div", {
        className: "nf-foot",
        children: [mode === 'auto' ? base === 'fog' ? '本作使用悬疑配乐。' : '聚会曲会自动轮换。' : mode === 'party' ? '只播放四首聚会曲。' : '换游戏也会保留选曲。', "\u70B9\u66F2\u540D\u53EF\u5355\u66F2\u5FAA\u73AF\u3002"]
      })]
    })]
  });
}
globalThis.NightMusic = {
  tracks,
  Player,
  theme,
  next
};

})();
