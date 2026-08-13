//! SLH-DSA (FIPS 205 / SPHINCS+) target definitions.

use arbitrary::Arbitrary;

use crate::{SigBackend, StubBackend, VerifyError};

/// A subset of SLH-DSA parameter sets. TODO(M1): extend to the full FIPS
/// 205 matrix (SHA2/SHAKE x {128,192,256} x {s,f}) once a real backend is
/// wired in.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Arbitrary)]
pub enum ParamSet {
    Sha2_128s,
    Sha2_128f,
    Shake256s,
}

impl ParamSet {
    /// FIPS 205 public key length in bytes.
    pub const fn pubkey_len(self) -> usize {
        match self {
            ParamSet::Sha2_128s | ParamSet::Sha2_128f => 32,
            ParamSet::Shake256s => 64,
        }
    }

    /// FIPS 205 signature length in bytes.
    pub const fn sig_len(self) -> usize {
        match self {
            ParamSet::Sha2_128s => 7856,
            ParamSet::Sha2_128f => 17088,
            ParamSet::Shake256s => 29792,
        }
    }
}

/// Structured fuzz input for the SLH-DSA verify target.
#[derive(Debug, Arbitrary)]
pub struct FuzzCase {
    pub param_set: ParamSet,
    pub pubkey: Vec<u8>,
    pub msg: Vec<u8>,
    pub sig: Vec<u8>,
}

/// Run one fuzz case against `backend`, never panicking on malformed input.
pub fn run(backend: &dyn SigBackend, case: &FuzzCase) -> Result<bool, VerifyError> {
    backend.verify(&case.pubkey, &case.msg, &case.sig)
}

/// Default placeholder backend for a given parameter set.
pub fn stub_backend(param_set: ParamSet) -> StubBackend {
    StubBackend {
        label: match param_set {
            ParamSet::Sha2_128s => "slhdsa-sha2-128s-stub",
            ParamSet::Sha2_128f => "slhdsa-sha2-128f-stub",
            ParamSet::Shake256s => "slhdsa-shake-256s-stub",
        },
        max_pubkey_len: param_set.pubkey_len() * 2,
        max_sig_len: param_set.sig_len() * 2,
    }
}
