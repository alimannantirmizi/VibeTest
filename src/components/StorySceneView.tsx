import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Baby, ScrollText } from 'lucide-react';
import type { StoryScene } from '../types';

interface Props {
  scene: StoryScene;
  narrator: string;
  onContinue: () => void;
}

export function StorySceneView({ scene, narrator, onContinue }: Props) {
  return (
    <motion.div
      key={scene.concept.tag}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="card p-6 sm:p-8 border-violet-400/20">
        <p className="text-xs uppercase tracking-widest text-violet-300/80 font-bold mb-3 flex items-center gap-1.5">
          <ScrollText size={14} /> {narrator} narrates…
        </p>
        <p className="text-gray-200 leading-relaxed italic">{scene.narrative}</p>
      </div>

      <div className="card p-6 sm:p-8">
        <p className="text-xs uppercase tracking-widest text-amber-300/90 font-bold mb-2 flex items-center gap-1.5">
          <BookOpen size={14} /> Concept unlocked
        </p>
        <h2 className="text-xl font-bold mb-3">{scene.concept.title}</h2>
        <p className="text-gray-300 leading-relaxed mb-4">{scene.concept.explanation}</p>

        <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-4 mb-4">
          <p className="text-xs uppercase tracking-widest text-cyan-300 font-bold mb-1.5 flex items-center gap-1.5">
            <Baby size={14} /> Like you're 10
          </p>
          <p className="text-sm text-cyan-100/90">{scene.concept.eli10}</p>
        </div>

        <ul className="space-y-2 mb-6">
          {scene.concept.keyPoints.map((kp, i) => (
            <li key={i} className="text-sm text-gray-300 flex gap-2">
              <span className="text-violet-400 shrink-0">◆</span> {kp}
            </li>
          ))}
        </ul>

        <button className="btn-primary w-full" onClick={onContinue}>
          Got it — onward <ArrowRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}
