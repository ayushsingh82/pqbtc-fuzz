//! Cross-implementation comparison (Milestone 2 groundwork).
//!
//! `compare` runs the same `(pubkey, msg, sig)` triple against every given
//! backend and reports any disagreement. A consensus-critical divergence is
//! any case where backends disagree on validity, or where one panics/errors
//! and another accepts.

use crate::{SigBackend, VerifyError};

#[derive(Debug, PartialEq, Eq)]
pub struct BackendResult {
    pub backend: &'static str,
    pub outcome: Result<bool, VerifyError>,
}

#[derive(Debug, PartialEq, Eq)]
pub struct DivergenceReport {
    pub results: Vec<BackendResult>,
    pub diverged: bool,
}

/// Compare every backend's verdict on the same input. `diverged` is true
/// iff the backends did not unanimously agree on the `Result<bool, _>`.
pub fn compare(backends: &[&dyn SigBackend], pubkey: &[u8], msg: &[u8], sig: &[u8]) -> DivergenceReport {
    let results: Vec<BackendResult> = backends
        .iter()
        .map(|b| BackendResult {
            backend: b.name(),
            outcome: b.verify(pubkey, msg, sig),
        })
        .collect();

    let diverged = results
        .windows(2)
        .any(|pair| pair[0].outcome != pair[1].outcome);

    DivergenceReport { results, diverged }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::StubBackend;

    #[test]
    fn identical_backends_never_diverge() {
        let a = StubBackend { label: "a", max_pubkey_len: 64, max_sig_len: 64 };
        let b = StubBackend { label: "b", max_pubkey_len: 64, max_sig_len: 64 };
        let report = compare(&[&a, &b], &[1, 2, 3], b"msg", &[1, 9, 9]);
        assert!(!report.diverged);
    }

    #[test]
    fn differing_bounds_can_diverge() {
        let strict = StubBackend { label: "strict", max_pubkey_len: 4, max_sig_len: 4 };
        let lenient = StubBackend { label: "lenient", max_pubkey_len: 64, max_sig_len: 64 };
        let report = compare(&[&strict, &lenient], &[1, 2, 3, 4, 5], b"msg", &[1]);
        assert!(report.diverged);
    }
}
