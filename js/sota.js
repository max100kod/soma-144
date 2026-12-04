// js/sota.js — компонент соты (исправленная версия)

document.addEventListener('alpine:init', () => {
  Alpine.data('sotaApp', () => ({
    selected: null,
    cx: 200,
    cy: 200,
    r: 130,
    verts: [],
    edges: [],
    hexPoints: '',
    // Пробрасываем глобальные данные в scope компонента
    M: window.M,
    VO: window.VO,
    EO: window.EO,
    PAIRS: window.PAIRS,

    init() {
      this.computeGeometry();
    },

    computeGeometry() {
      // Вершины
      this.verts = this.VO.map((id, i) => {
        const a = (-90 + i * 60) * Math.PI / 180;
        return {
          id: id,
          x: this.cx + this.r * Math.cos(a),
          y: this.cy + this.r * Math.sin(a),
          angle: a
        };
      });

      // Грани
      this.edges = this.EO.map((id, i) => {
        const a = (-60 + i * 60) * Math.PI / 180;
        const rr = this.r * Math.cos(Math.PI / 6);
        const p1 = this.verts[i];
        const p2 = this.verts[(i + 1) % 6];
        return {
          id: id,
          x: this.cx + rr * Math.cos(a),
          y: this.cy + rr * Math.sin(a),
          angle: a,
          p1x: p1.x,
          p1y: p1.y,
          p2x: p2.x,
          p2y: p2.y,
          labelX: this.cx + this.r * 0.62 * Math.cos(a),
          labelY: this.cy + this.r * 0.62 * Math.sin(a) + 4
        };
      });

      // Точки полигона
      this.hexPoints = this.verts.map(v => v.x.toFixed(1) + ',' + v.y.toFixed(1)).join(' ');
    },

    select(id) {
      this.selected = this.selected === id ? null : id;
    },

    isSelected(id) {
      return this.selected === id;
    },

    nodeColor(id) {
      const m = this.M[id];
      const on = this.isSelected(id);
      // Простая цветовая логика без hsl-утилиты
      if (m.kind === 'vertex') {
        return on ? '#f5f0e6' : 'rgba(245,240,230,0.4)';
      } else {
        return on ? '#4fd8c8' : 'rgba(79,216,200,0.4)';
      }
    },

    edgeColor(id) {
      const on = this.isSelected(id);
      return on ? 'rgba(79,216,200,0.7)' : 'rgba(79,216,200,0.25)';
    },

    selectedInfo() {
      if (!this.selected) return null;
      const m = this.M[this.selected];
      const pair = this.PAIRS.find(p => p.e === this.selected || p.v1 === this.selected || p.v2 === this.selected);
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
