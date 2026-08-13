//! ML-DSA (FIPS 204 / Dilithium) target definitions.

use arbitrary::Arbitrary;

use crate::{SigBackend, StubBackend, VerifyError};

/// ML-DSA parameter sets, as referenced by BIP-360.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Arbitrary)]
pub enum ParamSet {
    MlDsa44,
    MlDsa65,
    MlDsa87,
}

impl ParamSet {
    /// FIPS 204 public key length in bytes.
    pub const fn pubkey_len(self) -> usize {
        match self {
            ParamSet::MlDsa44 => 1312,
            ParamSet::MlDsa65 => 1952,
            ParamSet::MlDsa87 => 2592,
        }
    }

    /// FIPS 204 signature length in bytes.
    pub const fn sig_len(self) -> usize {
        match self {
            ParamSet::MlDsa44 => 2420,
            ParamSet::MlDsa65 => 3309,
            ParamSet::MlDsa87 => 4627,
        }
    }
}

/// Structured fuzz input for the ML-DSA verify target.
///
/// Deliberately allows `pubkey`/`sig` lengths that disagree with
/// `param_set`'s canonical sizes — boundary-length and malformed-encoding
/// cases are exactly what this harness needs to surface.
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

/// Default placeholder backend for a given parameter set, sized generously
/// above the canonical length so boundary/oversize cases still reach the
/// structural check instead of being rejected up front.
pub fn stub_backend(param_set: ParamSet) -> StubBackend {
    StubBackend {
        label: match param_set {
            ParamSet::MlDsa44 => "mldsa44-stub",
            ParamSet::MlDsa65 => "mldsa65-stub",
            ParamSet::MlDsa87 => "mldsa87-stub",
        },
        max_pubkey_len: param_set.pubkey_len() * 2,
        max_sig_len: param_set.sig_len() * 2,
    }
}
