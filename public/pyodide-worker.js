/* eslint-disable no-undef */
importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js");

let pyodideReadyPromise = null;
let pyodideInstance = null;

async function initPyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (pyodideReadyPromise) return pyodideReadyPromise;

  pyodideReadyPromise = (async () => {
    self.postMessage({ type: "status", status: "loading", message: "Loading Python runtime..." });
    const pyodide = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/",
    });

    self.postMessage({ type: "status", status: "loading", message: "Loading NumPy and SymPy packages..." });
    await pyodide.loadPackage(["numpy", "sympy"]);

    await pyodide.runPythonAsync(`
import sys
import io
import json
import numpy as np
import sympy as sp
from sympy import (
    Matrix, symbols, I, pi, sqrt, exp, sin, cos, tan,
    simplify, expand, factor, eye, zeros, Rational, conjugate,
    Abs, trace, det, Symbol, Function, Eq, dsolve, diff, trigsimp, re, im
)

__qm_outputs__ = {"latex": [], "checks": [], "plots": []}

def __qm_reset__():
    global __qm_outputs__
    __qm_outputs__ = {"latex": [], "checks": [], "plots": []}

def show_latex(label, expr):
    if isinstance(expr, str):
        tex = expr
    else:
        tex = sp.latex(expr)
    __qm_outputs__["latex"].append({"label": str(label), "latex": tex})

def verify(label, passed, detail=""):
    __qm_outputs__["checks"].append({
        "label": str(label),
        "passed": bool(passed),
        "detail": str(detail)
    })

def emit_plot(title, x_label, y_label, series):
    clean_series = []
    for s in series:
        clean_series.append({
            "name": str(s["name"]),
            "x": [float(v) for v in s["x"]],
            "y": [float(v) for v in s["y"]],
            "style": str(s.get("style", "solid")),
            "color": str(s.get("color", ""))
        })
    __qm_outputs__["plots"].append({
        "title": str(title),
        "xLabel": str(x_label),
        "yLabel": str(y_label),
        "series": clean_series
    })

def dag(M):
    if isinstance(M, np.ndarray):
        return np.conjugate(M.T)
    return M.H

def comm(A, B):
    if isinstance(A, np.ndarray) or isinstance(B, np.ndarray):
        return A @ B - B @ A
    return A * B - B * A

def anticomm(A, B):
    if isinstance(A, np.ndarray) or isinstance(B, np.ndarray):
        return A @ B + B @ A
    return A * B + B * A

# Common SymPy quantum definitions
ket0 = Matrix([[1], [0]])
ket1 = Matrix([[0], [1]])
bra0 = ket0.H
bra1 = ket1.H
ket_plus = (ket0 + ket1) / sqrt(2)
ket_minus = (ket0 - ket1) / sqrt(2)

I2 = eye(2)
sx = Matrix([[0, 1], [1, 0]])
sy = Matrix([[0, -I], [I, 0]])
sz = Matrix([[1, 0], [0, -1]])

# Common NumPy quantum definitions
np_ket0 = np.array([[1.0], [0.0]], dtype=np.complex128)
np_ket1 = np.array([[0.0], [1.0]], dtype=np.complex128)
np_I2 = np.eye(2, dtype=np.complex128)
np_sx = np.array([[0.0, 1.0], [1.0, 0.0]], dtype=np.complex128)
np_sy = np.array([[0.0, -1.0j], [1.0j, 0.0]], dtype=np.complex128)
np_sz = np.array([[1.0, 0.0], [0.0, -1.0]], dtype=np.complex128)
`);

    pyodideInstance = pyodide;
    self.postMessage({ type: "status", status: "ready", message: "Python (NumPy + SymPy) ready" });
    return pyodide;
  })();

  return pyodideReadyPromise;
}

self.onmessage = async (event) => {
  const { type, id, code } = event.data;

  if (type === "init") {
    try {
      await initPyodide();
    } catch (err) {
      self.postMessage({
        type: "status",
        status: "error",
        message: err?.message || "Failed to initialize Pyodide",
      });
    }
    return;
  }

  if (type === "run") {
    const startedAt = performance.now();
    try {
      const pyodide = await initPyodide();
      await pyodide.runPythonAsync(`
__qm_reset__()
__qm_stdout__ = io.StringIO()
__qm_stderr__ = io.StringIO()
__qm_old_out__ = sys.stdout
__qm_old_err__ = sys.stderr
sys.stdout = __qm_stdout__
sys.stderr = __qm_stderr__
`);

      let runError = null;
      try {
        await pyodide.runPythonAsync(code);
      } catch (err) {
        runError = err?.message || String(err);
      }

      const payloadJson = await pyodide.runPythonAsync(`
sys.stdout = __qm_old_out__
sys.stderr = __qm_old_err__
json.dumps({
    "stdout": __qm_stdout__.getvalue(),
    "stderr": __qm_stderr__.getvalue(),
    "latexOutputs": __qm_outputs__["latex"],
    "checks": __qm_outputs__["checks"],
    "plots": __qm_outputs__["plots"],
})
`);
      const parsed = JSON.parse(payloadJson);
      const elapsedMs = Math.round(performance.now() - startedAt);

      self.postMessage({
        type: "result",
        id,
        ok: !runError,
        stdout: parsed.stdout || "",
        stderr: parsed.stderr || "",
        latexOutputs: parsed.latexOutputs || [],
        checks: parsed.checks || [],
        plots: parsed.plots || [],
        error: runError,
        elapsedMs,
      });
    } catch (err) {
      self.postMessage({
        type: "result",
        id,
        ok: false,
        stdout: "",
        stderr: "",
        latexOutputs: [],
        checks: [],
        plots: [],
        error: err?.message || "Python execution error",
        elapsedMs: Math.round(performance.now() - startedAt),
      });
    }
  }
};
