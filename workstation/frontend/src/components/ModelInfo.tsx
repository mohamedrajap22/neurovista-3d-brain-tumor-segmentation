import { BrainCircuit, CheckCircle2, Cpu, Database, Gauge, Layers3, ShieldAlert } from 'lucide-react';
import type { ModelInfo as ModelInfoType } from '../types';
import { MetricCard } from './MetricCard';

export function ModelInfo({ model }: { model: ModelInfoType | null }) {
  if (!model) return <div className="panel viewer-loading">Loading model metadata…</div>;
  return (
    <div className="page-stack">
      <section className="page-heading">
        <div>
          <p className="section-kicker"><BrainCircuit size={17} /> Deployment model card</p>
          <h2>{model.model_name}</h2>
          <p>{model.architecture}</p>
        </div>
      </section>

      <section className="metric-grid">
        <MetricCard icon={Gauge} label="Test Dice" value={model.test_metrics.dice.toFixed(4)} helper={`95% CI ${model.test_metrics.dice_95_ci[0].toFixed(4)}–${model.test_metrics.dice_95_ci[1].toFixed(4)}`} />
        <MetricCard icon={Layers3} label="Patch size" value={model.training_patch_dhw.join('×')} helper="D × H × W" />
        <MetricCard icon={Cpu} label="ONNX runtime" value={model.cpu_runtime_verified ? 'Verified' : 'Not verified'} helper="CPUExecutionProvider" />
        <MetricCard icon={Database} label="Held-out test cases" value={String(model.test_metrics.test_cases)} helper={model.training_sources.join(' + ')} />
      </section>

      <section className="two-column-grid">
        <article className="panel">
          <div className="panel-header"><div><p className="section-kicker">Contract</p><h3>Input and inference</h3></div></div>
          <div className="definition-list">
            <div><span>Model ID</span><strong>{model.model_id}</strong></div>
            <div><span>Input tensor</span><strong>{model.input_shape.join(' × ')}</strong></div>
            <div><span>Channel order</span><strong>{model.channel_order.map((item) => item.toUpperCase()).join(' · ')}</strong></div>
            <div><span>Normalization</span><strong>{model.normalization}</strong></div>
            <div><span>Sigmoid threshold</span><strong>{model.segmentation_threshold.toFixed(2)}</strong></div>
            <div><span>Sliding-window overlap</span><strong>{Math.round(model.sliding_window_overlap * 100)}%</strong></div>
            <div><span>Checkpoint epoch</span><strong>{model.checkpoint_epoch}</strong></div>
            <div><span>Trainable parameters</span><strong>{model.trainable_parameters.toLocaleString()}</strong></div>
          </div>
        </article>

        <article className="panel">
          <div className="panel-header"><div><p className="section-kicker">Measured performance</p><h3>Held-out test metrics</h3></div></div>
          <div className="metric-table large-metric-table">
            <div><span>Dice</span><strong>{model.test_metrics.dice.toFixed(4)}</strong></div>
            <div><span>Intersection over Union</span><strong>{model.test_metrics.iou.toFixed(4)}</strong></div>
            <div><span>Sensitivity</span><strong>{model.test_metrics.sensitivity.toFixed(4)}</strong></div>
            <div><span>Specificity</span><strong>{model.test_metrics.specificity.toFixed(4)}</strong></div>
            <div><span>Best validation Dice</span><strong>{model.best_validation_dice.toFixed(4)}</strong></div>
          </div>
          <div className="info-strip"><CheckCircle2 size={17} /> The uploaded ONNX graph uses opset 18 and has been loaded successfully with CPU ONNX Runtime.</div>
        </article>
      </section>

      <section className="panel">
        <div className="panel-header"><div><p className="section-kicker">Compatibility</p><h3>Deployment integration</h3></div></div>
        <div className="compatibility-grid">
          {[
            ['Volumetric context', 'The network consumes four 3D modalities together instead of processing isolated 2D slices.'],
            ['Attention-gated skips', 'Attention gates suppress background activations while retaining tumour-relevant encoder features.'],
            ['Locked preprocessing', 'The application reproduces non-zero z-score normalization, brain cropping, divisible padding and channel order.'],
            ['Patch-based deployment', 'Large volumes are divided into fixed ONNX windows, blended, thresholded and restored to original geometry.'],
            ['Human review', 'The output includes three orthogonal views, a 3D surface, downloadable masks and a recorded review decision.'],
            ['Traceability', 'Every case records its random ID, model version, processing stage, timestamps and exported artifacts.'],
          ].map(([title, body]) => <div className="compatibility-card" key={title}><CheckCircle2 size={19} /><div><strong>{title}</strong><p>{body}</p></div></div>)}
        </div>
      </section>

      <section className="disclaimer-banner danger"><ShieldAlert size={22} /><div><strong>Medical-use limitation</strong><p>{model.warning}</p></div></section>
    </div>
  );
}
