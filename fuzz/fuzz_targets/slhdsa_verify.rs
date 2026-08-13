#![no_main]

use libfuzzer_sys::fuzz_target;
use pqbtc_fuzz_core::slhdsa::{self, FuzzCase};

fuzz_target!(|case: FuzzCase| {
    let backend = slhdsa::stub_backend(case.param_set);
    let _ = slhdsa::run(&backend, &case);
});
