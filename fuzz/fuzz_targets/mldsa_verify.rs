#![no_main]

use libfuzzer_sys::fuzz_target;
use pqbtc_fuzz_core::mldsa::{self, FuzzCase};

fuzz_target!(|case: FuzzCase| {
    let backend = mldsa::stub_backend(case.param_set);
    // Malformed encodings and boundary-length inputs must never panic;
    // Err is an acceptable outcome, a panic is a finding.
    let _ = mldsa::run(&backend, &case);
});
