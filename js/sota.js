// js/sota.js — компонент соты
// Регистрирует Alpine.data('sotaApp', ...)

document.addEventListener('alpine:init', () => {
  Alpine.data('sotaApp', () => ({
    selected: null,        // id выбранного медиатора
    cx: 200, cy: 200, r: 130,  // геометрия соты
    verts: [], edges: [], hexPoints: '',

    init() {
      this.computeGeometry();
    },

    computeGeometry() {
      // Вершины: 6 точек по кругу
      this.verts = VO.map((id, i) => {
        const a = (-90 + i * 60) * Math.PI / 180;
        return {
          id,
          x: this.cx + this.r * Math.cos(a),
          y: this.cy + this.r * Math.sin(a),
          angle: a
        };
      });

      // Грани: середины между вершинами
      this.edges = EO.map((id, i) => {
        const a = (-60 + i * 60) * Math.PI / 180;
        const rr = this.r * Math.cos(Math.PI / 6);
        const p1 = this.verts[i];
        const p2 = this.verts[(i + 1) % 6];
        return {
          id,
          x: this.cx + rr * Math.cos(a),
          y: this.cy + rr * Math.sin(a),
          angle: a,
          p1: [p1.x, p1.y],
          p2: [p2.x, p2.y],
          labelX: this.cx + this.r * 0.62 * Math.cos(a),
          labelY: this.cy + this.r * 0.62 * Math.sin(a) + 4
        };
      });

      // Точки полигона (для фона)
      this.hexPoints = this.verts.map(v => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');
    },

    select(id) {
      this.selected = this.selected === id ? null : id;
    },

    isSelected(id) {
      return this.selected === id;
    },

    nodeColor(id) {
      const m = M[id];
      const on = this.isSelected(id);
      return mc(id, on ? 1 : 0.4);
    },

    edgeColor(id) {
      const on = this.isSelected(id);
      return mc(id, on ? 0.7 : 0.25);
    },

    selectedInfo() {
      if (!this.selected) return null;
      const m = M[this.selected];
      const pair = PAIRS.find(p => p.e === this.selected || p.v1 === this.selected || p.v2 === this.selected);
      return {
        name: m.n,
        role: m.role,
        kind: m.kind === 'vertex' ? 'вершина · стояние' : 'грань · поток',
        desc: m.f,
        gift: m.g,
        shadow: m.sh,
        prog: m.prog,
        pairWhy: pair ? pair.why : ''
      };
    }
  }));
});
