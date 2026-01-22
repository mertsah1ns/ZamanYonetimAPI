import React from 'react';
import { Sidebar } from '../components/Sidebar';

type TimerMode = 'work' | 'shortBreak' | 'longBreak';

const WORK_DURATION = 25 * 60;
const SHORT_BREAK_DURATION = 5 * 60;
const LONG_BREAK_DURATION = 15 * 60;

export function PomodoroPage(): React.ReactElement {
	const [timeLeft, setTimeLeft] = React.useState(WORK_DURATION);
	const [isRunning, setIsRunning] = React.useState(false);
	const [mode, setMode] = React.useState<TimerMode>('work');
	const [completedPomodoros, setCompletedPomodoros] = React.useState(0);
	const intervalRef = React.useRef<NodeJS.Timeout | null>(null);

	React.useEffect(() => {
		if (isRunning && timeLeft > 0) {
			intervalRef.current = setInterval(() => {
				setTimeLeft((prev) => {
					if (prev <= 1) {
						setIsRunning(false);
						handleTimerComplete();
						return 0;
					}
					return prev - 1;
				});
			}, 1000);
		} else {
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
				intervalRef.current = null;
			}
		}

		return () => {
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
			}
		};
	}, [isRunning, timeLeft]);

	const handleTimerComplete = () => {
		if (mode === 'work') {
			const newCount = completedPomodoros + 1;
			setCompletedPomodoros(newCount);
			if (newCount % 4 === 0) {
				setMode('longBreak');
				setTimeLeft(LONG_BREAK_DURATION);
			} else {
				setMode('shortBreak');
				setTimeLeft(SHORT_BREAK_DURATION);
			}
		} else {
			setMode('work');
			setTimeLeft(WORK_DURATION);
		}
	};

	const handleStartPause = () => {
		setIsRunning(!isRunning);
	};

	const handleReset = () => {
		setIsRunning(false);
		if (mode === 'work') {
			setTimeLeft(WORK_DURATION);
		} else if (mode === 'shortBreak') {
			setTimeLeft(SHORT_BREAK_DURATION);
		} else {
			setTimeLeft(LONG_BREAK_DURATION);
		}
	};

	const handleModeChange = (newMode: TimerMode) => {
		setIsRunning(false);
		setMode(newMode);
		if (newMode === 'work') {
			setTimeLeft(WORK_DURATION);
		} else if (newMode === 'shortBreak') {
			setTimeLeft(SHORT_BREAK_DURATION);
		} else {
			setTimeLeft(LONG_BREAK_DURATION);
		}
	};

	const formatTime = (seconds: number) => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
	};

	const progress = (() => {
		let total = WORK_DURATION;
		if (mode === 'shortBreak') total = SHORT_BREAK_DURATION;
		if (mode === 'longBreak') total = LONG_BREAK_DURATION;
		return ((total - timeLeft) / total) * 100;
	})();

	const modeLabels = {
		work: 'Çalışma',
		shortBreak: 'Kısa Mola',
		longBreak: 'Uzun Mola',
	};

	const modeColors = {
		work: 'text-amber-400',
		shortBreak: 'text-green-400',
		longBreak: 'text-blue-400',
	};

	const modeBgColors = {
		work: 'bg-amber-500/20',
		shortBreak: 'bg-green-500/20',
		longBreak: 'bg-blue-500/20',
	};

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-4xl mx-auto space-y-8">
					<div className="flex flex-col gap-2">
						<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Pomodoro</h1>
						<p className="text-stone-400 text-base font-normal leading-normal">Odaklan ve verimli çalış</p>
					</div>

					<div className="glass-card rounded-2xl p-8">
						<div className="flex flex-col items-center gap-8">
							<div className="flex gap-3">
								{(['work', 'shortBreak', 'longBreak'] as TimerMode[]).map((m) => (
									<button
										key={m}
										onClick={() => handleModeChange(m)}
										className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
											mode === m
												? `${modeBgColors[m]} ${modeColors[m]} border border-amber-500/30`
												: 'bg-[#1a1a1a] text-stone-400 hover:bg-white/5'
										}`}
									>
										{modeLabels[m]}
									</button>
								))}
							</div>

							<div className="relative w-64 h-64">
								<svg className="transform -rotate-90 w-full h-full">
									<circle
										cx="128"
										cy="128"
										r="120"
										stroke="rgba(255, 200, 100, 0.1)"
										strokeWidth="8"
										fill="transparent"
									/>
									<circle
										cx="128"
										cy="128"
										r="120"
										stroke={mode === 'work' ? '#fbbf24' : mode === 'shortBreak' ? '#4ade80' : '#60a5fa'}
										strokeWidth="8"
										fill="transparent"
										strokeDasharray={`${2 * Math.PI * 120}`}
										strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
										strokeLinecap="round"
										className="transition-all duration-1000"
									/>
								</svg>
								<div className="absolute inset-0 flex flex-col items-center justify-center">
									<div className={`text-6xl font-black ${modeColors[mode]}`}>{formatTime(timeLeft)}</div>
									<p className="text-stone-400 text-sm mt-2">{modeLabels[mode]}</p>
								</div>
							</div>

							<div className="flex items-center gap-4">
								<button
									onClick={handleStartPause}
									className="flex items-center gap-2 px-8 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-500/90 font-semibold shadow-lg hover:shadow-xl transition-all"
								>
									<span className="material-symbols-outlined">{isRunning ? 'pause' : 'play_arrow'}</span>
									{isRunning ? 'Duraklat' : 'Başlat'}
								</button>
								<button
									onClick={handleReset}
									className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] text-stone-300 rounded-xl hover:bg-white/10 font-semibold transition-all"
								>
									<span className="material-symbols-outlined">refresh</span>
									Sıfırla
								</button>
							</div>
						</div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between mb-2">
								<div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
									<span className="material-symbols-outlined text-amber-400 text-2xl">timer</span>
								</div>
								<span className="text-2xl font-black text-white">{completedPomodoros}</span>
							</div>
							<p className="text-sm font-medium text-stone-400">Tamamlanan Pomodoro</p>
						</div>
						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between mb-2">
								<div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
									<span className="material-symbols-outlined text-amber-400 text-2xl">schedule</span>
								</div>
								<span className="text-2xl font-black text-white">{Math.floor((completedPomodoros * WORK_DURATION) / 60)}</span>
							</div>
							<p className="text-sm font-medium text-stone-400">Toplam Çalışma (dakika)</p>
						</div>
						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between mb-2">
								<div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
									<span className="material-symbols-outlined text-amber-400 text-2xl">trending_up</span>
								</div>
								<span className="text-2xl font-black text-white">
									{completedPomodoros > 0 ? Math.round((completedPomodoros / (completedPomodoros + 1)) * 100) : 0}%
								</span>
							</div>
							<p className="text-sm font-medium text-stone-400">Verimlilik</p>
						</div>
					</div>

					<div className="glass-card rounded-2xl p-6">
						<h3 className="text-white text-xl font-bold mb-4">Pomodoro Tekniği</h3>
						<div className="space-y-3 text-stone-300 text-sm">
							<div className="flex items-start gap-3">
								<span className="material-symbols-outlined text-amber-400 text-lg shrink-0">check_circle</span>
								<p>25 dakika odaklanarak çalış, sonra 5 dakika mola ver</p>
							</div>
							<div className="flex items-start gap-3">
								<span className="material-symbols-outlined text-amber-400 text-lg shrink-0">check_circle</span>
								<p>Her 4 pomodoro sonrası 15 dakika uzun mola al</p>
							</div>
							<div className="flex items-start gap-3">
								<span className="material-symbols-outlined text-amber-400 text-lg shrink-0">check_circle</span>
								<p>Zamanlayıcıyı kullanarak dikkat dağınıklığını azalt</p>
							</div>
							<div className="flex items-start gap-3">
								<span className="material-symbols-outlined text-amber-400 text-lg shrink-0">check_circle</span>
								<p>Her pomodoro sonunda kısa bir mola ile zihnini tazele</p>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}

