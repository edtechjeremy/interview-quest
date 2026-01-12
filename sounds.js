// Sound Effects System using Web Audio API
// Creates procedural sounds for maximum engagement without loading audio files

class SoundEngine {
    constructor() {
        this.audioContext = null;
        this.enabled = true;
        this.volume = 0.3;
        this.init();
    }

    init() {
        try {
            // Create AudioContext on user interaction (required by browsers)
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
            this.enabled = false;
        }
    }

    // Enable sound (call after first user interaction)
    enable() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
        this.enabled = true;
    }

    // Create oscillator for synthesized sounds
    createOscillator(frequency, type = 'sine') {
        if (!this.enabled || !this.audioContext) return null;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;
        gainNode.gain.value = this.volume;

        return { oscillator, gainNode };
    }

    // Button click sound - subtle and satisfying
    playClick() {
        if (!this.enabled || !this.audioContext) return;

        const { oscillator, gainNode } = this.createOscillator(800, 'sine');
        const now = this.audioContext.currentTime;

        gainNode.gain.setValueAtTime(this.volume * 0.3, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        oscillator.start(now);
        oscillator.stop(now + 0.1);
    }

    // Success sound - happy and rewarding
    playSuccess() {
        if (!this.enabled || !this.audioContext) return;

        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 chord
        const now = this.audioContext.currentTime;

        notes.forEach((freq, i) => {
            const { oscillator, gainNode } = this.createOscillator(freq, 'sine');

            gainNode.gain.setValueAtTime(this.volume * 0.2, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

            oscillator.start(now + i * 0.05);
            oscillator.stop(now + 0.5);
        });
    }

    // Level up sound - triumphant and exciting
    playLevelUp() {
        if (!this.enabled || !this.audioContext) return;

        const notes = [392, 494, 587, 784, 988]; // G4, B4, D5, G5, B5 - ascending
        const now = this.audioContext.currentTime;

        notes.forEach((freq, i) => {
            const { oscillator, gainNode } = this.createOscillator(freq, 'triangle');

            gainNode.gain.setValueAtTime(this.volume * 0.25, now + i * 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.3);

            oscillator.start(now + i * 0.1);
            oscillator.stop(now + i * 0.1 + 0.3);
        });
    }

    // Badge unlock sound - special achievement feeling
    playBadgeUnlock() {
        if (!this.enabled || !this.audioContext) return;

        // Magical sparkle sound
        const notes = [1046.5, 1318.5, 1568, 2093]; // C6, E6, G6, C7
        const now = this.audioContext.currentTime;

        notes.forEach((freq, i) => {
            const { oscillator, gainNode } = this.createOscillator(freq, 'sine');

            gainNode.gain.setValueAtTime(this.volume * 0.15, now + i * 0.08);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.4);

            oscillator.start(now + i * 0.08);
            oscillator.stop(now + i * 0.08 + 0.4);
        });
    }

    // XP gain sound - satisfying coin collection sound
    playXPGain() {
        if (!this.enabled || !this.audioContext) return;

        const { oscillator, gainNode } = this.createOscillator(880, 'square');
        const now = this.audioContext.currentTime;

        oscillator.frequency.setValueAtTime(880, now);
        oscillator.frequency.exponentialRampToValueAtTime(1760, now + 0.1);

        gainNode.gain.setValueAtTime(this.volume * 0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        oscillator.start(now);
        oscillator.stop(now + 0.15);
    }

    // Streak fire sound - exciting whoosh
    playStreakFire() {
        if (!this.enabled || !this.audioContext) return;

        const { oscillator, gainNode } = this.createOscillator(200, 'sawtooth');
        const now = this.audioContext.currentTime;

        oscillator.frequency.setValueAtTime(200, now);
        oscillator.frequency.exponentialRampToValueAtTime(50, now + 0.3);

        gainNode.gain.setValueAtTime(this.volume * 0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

        oscillator.start(now);
        oscillator.stop(now + 0.3);
    }

    // Lesson complete sound - fanfare!
    playLessonComplete() {
        if (!this.enabled || !this.audioContext) return;

        const melody = [
            { freq: 523.25, time: 0 },    // C5
            { freq: 587.33, time: 0.15 },  // D5
            { freq: 659.25, time: 0.3 },   // E5
            { freq: 783.99, time: 0.45 },  // G5
            { freq: 1046.5, time: 0.6 }    // C6
        ];
        const now = this.audioContext.currentTime;

        melody.forEach(note => {
            const { oscillator, gainNode } = this.createOscillator(note.freq, 'triangle');

            gainNode.gain.setValueAtTime(this.volume * 0.3, now + note.time);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + note.time + 0.25);

            oscillator.start(now + note.time);
            oscillator.stop(now + note.time + 0.25);
        });
    }

    // Error/warning sound - gentle but noticeable
    playWarning() {
        if (!this.enabled || !this.audioContext) return;

        const { oscillator, gainNode } = this.createOscillator(300, 'square');
        const now = this.audioContext.currentTime;

        gainNode.gain.setValueAtTime(this.volume * 0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }

    // Whoosh sound for screen transitions
    playTransition() {
        if (!this.enabled || !this.audioContext) return;

        const { oscillator, gainNode } = this.createOscillator(1000, 'sine');
        const now = this.audioContext.currentTime;

        oscillator.frequency.setValueAtTime(1000, now);
        oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.2);

        gainNode.gain.setValueAtTime(this.volume * 0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }

    // Progress update sound - subtle positive feedback
    playProgress() {
        if (!this.enabled || !this.audioContext) return;

        const { oscillator, gainNode } = this.createOscillator(660, 'sine');
        const now = this.audioContext.currentTime;

        gainNode.gain.setValueAtTime(this.volume * 0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }

    // Tick sound for counting/animating numbers
    playTick() {
        if (!this.enabled || !this.audioContext) return;

        const { oscillator, gainNode } = this.createOscillator(1200, 'sine');
        const now = this.audioContext.currentTime;

        gainNode.gain.setValueAtTime(this.volume * 0.08, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

        oscillator.start(now);
        oscillator.stop(now + 0.05);
    }

    // Celebration sound - big achievement
    playCelebration() {
        if (!this.enabled || !this.audioContext) return;

        // Play a series of ascending notes with harmony
        const now = this.audioContext.currentTime;
        const baseNotes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

        baseNotes.forEach((freq, i) => {
            // Main note
            const { oscillator: osc1, gainNode: gain1 } = this.createOscillator(freq, 'sine');
            gain1.gain.setValueAtTime(this.volume * 0.2, now + i * 0.1);
            gain1.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.4);
            osc1.start(now + i * 0.1);
            osc1.stop(now + i * 0.1 + 0.4);

            // Harmony (perfect fifth)
            const { oscillator: osc2, gainNode: gain2 } = this.createOscillator(freq * 1.5, 'sine');
            gain2.gain.setValueAtTime(this.volume * 0.15, now + i * 0.1);
            gain2.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.4);
            osc2.start(now + i * 0.1);
            osc2.stop(now + i * 0.1 + 0.4);
        });
    }

    // Set volume (0.0 to 1.0)
    setVolume(level) {
        this.volume = Math.max(0, Math.min(1, level));
    }

    // Toggle sound on/off
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

// Create global sound engine instance
const soundEngine = new SoundEngine();

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = soundEngine;
}
