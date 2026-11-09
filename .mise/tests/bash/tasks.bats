#!/usr/bin/env bats

setup() {
  load 'test_helper/common-setup'
  _common_setup
}

# -----------------------------------------------------------------------------
# check:links
# -----------------------------------------------------------------------------

@test "check:links: --help prints usage" {
  run "${PROJECT_ROOT}/.mise/tasks/check/links" --help
  assert_success
  assert_output --partial "Usage: mise run check:links"
}

@test "check:links: fails when site directory does not exist" {
  run "${PROJECT_ROOT}/.mise/tasks/check/links" --site-dir "/tmp/nonexistent-blog-site-dir-$$"
  assert_failure
  assert_output --partial "Site directory"
}

# -----------------------------------------------------------------------------
# check:trivy
# -----------------------------------------------------------------------------

@test "check:trivy: --help prints usage" {
  run "${PROJECT_ROOT}/.mise/tasks/check/trivy" --help
  assert_success
  assert_output --partial "Usage: mise run check:trivy"
}

@test "check:trivy: fails when target directory does not exist" {
  run "${PROJECT_ROOT}/.mise/tasks/check/trivy" "/tmp/nonexistent-blog-target-dir-$$"
  assert_failure
  assert_output --partial "does not exist"
}

# -----------------------------------------------------------------------------
# check:workflows
# -----------------------------------------------------------------------------

@test "check:workflows: --help prints usage" {
  run "${PROJECT_ROOT}/.mise/tasks/check/workflows" --help
  assert_success
  assert_output --partial "Usage: mise run check:workflows"
}

