"use strict";

(() => {
  const BAR_COUNT = 42;

  function peaksFromWav(buffer) {
    if (buffer.byteLength <= 44) return [];
    const pcm = new DataView(buffer, 44);
    const sampleCount = Math.floor(pcm.byteLength / 2);
    const peaks = Array.from({ length: BAR_COUNT }, (_, index) => {
      const start = Math.floor(sampleCount * index / BAR_COUNT);
      const end = Math.floor(sampleCount * (index + 1) / BAR_COUNT);
      let energy = 0;
      for (let i = start; i < end; i += 1) {
        const sample = pcm.getInt16(i * 2, true) / 32768;
        energy += sample * sample;
      }
      return Math.sqrt(energy / Math.max(1, end - start));
    });
    const max = Math.max(...peaks, 0.05);
    return peaks.map(peak => 8 + Math.round(90 * Math.sqrt(peak / max)));
  }

  function createElement(tag, className, content) {
    const node = document.createElement(tag);
    node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  class VoicePicker {
    constructor(container, { fetchSample, onSelect, onError, labels }) {
      this.container = container;
      this.fetchSample = fetchSample;
      this.onSelect = onSelect;
      this.onError = onError;
      this.labels = labels;
      this.samples = new Map();
      this.cards = new Map();
      this.namespace = "";
      this.playing = undefined;
    }

    async getSample(namespace, key) {
      const id = `${namespace}/${key}`;
      if (!this.samples.has(id)) {
        const sample = this.fetchSample(namespace, key).then(async response => {
          if (!response.ok) throw new Error("sample_unavailable");
          const bytes = await response.arrayBuffer();
          return { peaks: peaksFromWav(bytes), url: URL.createObjectURL(new Blob([bytes], { type: "audio/wav" })) };
        }).catch(error => {
          this.samples.delete(id);
          throw error;
        });
        this.samples.set(id, sample);
      }
      return this.samples.get(id);
    }

    setVoices(namespace, voices, selected, disabled = false) {
      const signature = JSON.stringify([namespace, voices]);
      if (signature !== this.signature) {
        this.stop();
        this.signature = signature;
        this.namespace = namespace;
        this.cards = new Map(voices.map(voice => [voice.key, this.createCard(voice)]));
        this.container.replaceChildren(...[...this.cards.values()].map(card => card.element));
      }
      for (const [key, card] of this.cards) {
        card.input.disabled = disabled;
        card.input.checked = selected === key;
        card.element.classList.toggle("is-selected", card.input.checked);
        this.setPlayState(card, this.playing?.card === card);
      }
    }

    createCard(voice) {
      const element = createElement("article", "voice-tile");
      const label = createElement("label", "voice-choice");
      const name = createElement("span", "voice-name", voice.label);
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `${this.container.id}-choice`;
      input.value = voice.key;
      input.addEventListener("change", () => {
        if (input.checked) this.onSelect(voice.key);
      });
      label.append(name, input);
      const row = createElement("div", "voice-preview");
      const play = createElement("button", "voice-play");
      play.type = "button";
      const wave = createElement("div", "voice-wave");
      wave.setAttribute("aria-hidden", "true");
      const bars = Array.from({ length: BAR_COUNT }, () => createElement("span", "voice-bar"));
      wave.append(...bars);
      row.append(play, wave);
      element.append(label, row);
      const card = { element, label: voice.label, input, play, bars };
      const namespace = this.namespace;
      play.addEventListener("click", () => this.play(namespace, voice.key, card));
      this.getSample(namespace, voice.key).then(sample => {
        sample.peaks.forEach((peak, index) => bars[index].style.setProperty("--amplitude", `${peak}%`));
      }).catch(() => {});
      return card;
    }

    setPlayState(card, active) {
      card.play.classList.toggle("is-playing", active);
      card.play.setAttribute("aria-pressed", String(active));
      const labels = this.labels();
      card.play.setAttribute("aria-label", `${active ? labels.stop : labels.play} ${card.label}`);
    }

    stop() {
      if (!this.playing) return;
      const { card, audio } = this.playing;
      this.playing = undefined;
      audio?.pause();
      card.bars.forEach(bar => bar.classList.remove("is-progress"));
      this.setPlayState(card, false);
    }

    async play(namespace, key, card) {
      const alreadyPlaying = this.playing?.card === card;
      this.stop();
      if (alreadyPlaying) return;
      const session = { card };
      this.playing = session;
      this.setPlayState(card, true);
      try {
        const sample = await this.getSample(namespace, key);
        if (this.playing !== session) return;
        const audio = new Audio(sample.url);
        session.audio = audio;
        audio.ontimeupdate = () => {
          const progress = audio.duration ? audio.currentTime / audio.duration : 0;
          card.bars.forEach((bar, index) => bar.classList.toggle("is-progress", index / BAR_COUNT < progress));
        };
        audio.onended = () => { if (this.playing === session) this.stop(); };
        await audio.play();
      } catch {
        if (this.playing !== session) return;
        this.stop();
        this.onError();
      }
    }
  }

  window.VoicePicker = VoicePicker;
})();
