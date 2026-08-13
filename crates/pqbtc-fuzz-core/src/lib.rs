//! Shared harness code for `pqbtc-fuzz`.
//!
//! This crate defines the `SigBackend` abstraction that both the fuzz
//! targets (`fuzz/`) and the differential test suite build on. Milestone 1
//! ships a structural [`StubBackend`] so the harness, CI, and fuzz targets
//! are exercised end-to-end today; wiring real backends (libbitcoinpqc via
//! FFI, the BTQ P2MR testnet, NIST reference vectors) is follow-up work that
//! plugs into this same trait without touching the fuzz targets.

use thiserror::Error;

pub mod differential;
pub mod mldsa;
pub mod slhdsa;

#[derive(Debug, Error, PartialEq, Eq)]
pub enum VerifyError {
    #[error("public key length {0} out of bounds for this scheme")]
    BadPublicKeyLen(usize),
    #[error("signature length {0} out of bounds for this scheme")]
    BadSignatureLen(usize),
}

/// A pluggable signature-verification backend for a single PQ scheme.
///
/// Real implementations (libbitcoinpqc FFI bindings, a testnet RPC client,
/// a NIST KAT-vector replayer) implement this trait; fuzz targets and the
/// differential suite are written against the trait, not a concrete crate.
pub trait SigBackend {
    fn name(&self) -> &'static str;
    fn verify(&self, pubkey: &[u8], msg: &[u8], sig: &[u8]) -> Result<bool, VerifyError>;
}

/// Placeholder backend: enforces only structural bounds (nonzero, under a
/// generous upper bound), never real cryptographic validity.
///
/// Exists so the fuzzing/differential harness has *something* to run
/// against before real backends are integrated. Must not be treated as a
/// security backend.
pub struct StubBackend {
    pub label: &'static str,
    pub max_pubkey_len: usize,
    pub max_sig_len: usize,
}

impl SigBackend for StubBackend {
    fn name(&self) -> &'static str {
        self.label
    }

    fn verify(&self, pubkey: &[u8], _msg: &[u8], sig: &[u8]) -> Result<bool, VerifyError> {
        if pubkey.is_empty() || pubkey.len() > self.max_pubkey_len {
            return Err(VerifyError::BadPublicKeyLen(pubkey.len()));
        }
        if sig.is_empty() || sig.len() > self.max_sig_len {
            return Err(VerifyError::BadSignatureLen(sig.len()));
        }
        // Structural-only placeholder: never a real cryptographic check.
        Ok(sig.first() == pubkey.first())
    }
}
