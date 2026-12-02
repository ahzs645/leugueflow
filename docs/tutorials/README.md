# LeagueFlow WordPress tutorials

Start with **Setup check**, then follow the feature paths below on a disposable
WordPress site. Use fictional teams, players and matches. LeagueFlow 1.2.1
requires WordPress 6.5 or newer and PHP 8.1 or newer. The plugin header declares
these requirements and CI runs the WordPress integration suite against 6.5 and
the latest release with MySQL. [Plugin header](../../leagueflow.php) · [CI](../../.github/workflows/release.yml)

## Check what Soccer needs before scheduling

1. Install and activate LeagueFlow. Open **LeagueFlow → Sports**, select **Soccer** and save.
2. Open **LeagueFlow → Setup check**. The summary lists enabled sports and their current seasons.
3. Choose **Soccer**. Look at **Current season** in the checks table. On an empty
   site it reads **Not set**. Blocks and shortcodes that leave the season blank
   show every season until a current season is set for Soccer.
4. To continue outside the replay, open **LeagueFlow → Seasons**, create a
   Soccer season and mark it **Current**. Return to Setup check and confirm
   that the new season is listed.

The [TourKit recipe](setup-check.json) covers steps 2–3. It starts after sport
setup with the default Soccer sport enabled, and the site has no custom teams
or seasons. The three steps were captured on WordPress 6.8.3 with PHP 8.3.36
and LeagueFlow 1.2.1. The final checkpoint checks the visible **Not set** value.
The saved lesson was also practiced offline through completion, reset, Watch,
and a Capture Studio save.
[Recorded lesson](captures/wordpress-6.8.3/lesson.tourkit) · [Build manifest](captures/wordpress-6.8.3/build.json) · [Setup check implementation](../../includes/class-admin-setup.php) · [Season selection](../../includes/class-taxonomies.php)

## Enable the admin tutorial in a plugin ZIP

Run these commands from the LeagueFlow root with Node 22.18+ and Python 3.

```sh
git submodule update --init -- vendor/tourkit
npm --prefix vendor/tourkit ci
python3 scripts/build.py --with-tutorials --output dist/pilot
```

Install `dist/pilot/leagueflow-1.2.1-tutorials.zip` on a test site. An account with access to **LeagueFlow → Setup check** can choose **Download Setup check tutorial**, then open the downloaded HTML file to practice with the sample league. Standard releases use `python3 scripts/build.py` and omit the tutorial attachment and link. The pilot ZIP has its own checksum and leaves the public update manifest alone.

## Build the replay

Run from the LeagueFlow repository root using Node 22.18 or newer, npm, Python
3, curl and unzip. The build uses the canonical WordPress plugin ZIP and a fresh
Playground site. The recipe pins WordPress 6.8.3 and PHP 8.3.

```sh
git submodule update --init -- vendor/tourkit
npm ci --prefix vendor/tourkit
npm --prefix vendor/tourkit exec -- playwright install chromium
python3 scripts/build.py
npm exec --yes --package=@wp-playground/cli@3.1.66 -- node vendor/tourkit/tooling/compile-wordpress.mjs docs/tutorials/setup-check.json dist/leagueflow-1.2.1.zip dist/tutorials/setup-check-6.8.3
```

Open the generated `index.html` to practice, or `studio/index.html` to edit the
lesson. You can also import the recorded `lesson.tourkit` in Capture Studio.
`build.json` records the installed versions and input ZIP hashes. Choose a fresh
output directory for each build. Append `--wordpress 7.0` or `--wordpress latest`
to exercise a different supported core release. Use a MySQL or MariaDB development site for
the scheduling, requests and result-writing walkthroughs.
Those workflows use database locks and transactions that the read-only Setup
check lesson does not exercise. [Development guide](../ZOER-DEVELOPMENT.md)

## Feature walkthroughs

| Workflow | What to do and verify | Functions and supporting material |
| --- | --- | --- |
| Set up a sport and division | Save the enabled sports. Create a competition and a current season belonging to one sport. Use Setup check to verify the scope. In the mapping tool, preview unassigned records before applying a mapping. | `Sports_Manager::update_enabled_sports`, `Admin_Setup::checks`, `plan` and `apply`, and `get_current_season_id`. [Admin workflow](../ADMIN-WORKFLOW.md) · [Sport setup tests](../../tests/wordpress-sports-setup.php) |
| Build teams and rosters | Create two teams in the same sport and level. Add a fictional player and verify the membership and team-specific position. Open a public Team Roster block to see the published team roster. | `Admin::save_team_meta` and `save_player_meta`, `get_player_team_ids`, `Renderer::render_team_roster`. [Admin workflow](../ADMIN-WORKFLOW.md) · [Admin tests](../../tests/wordpress-admin.php) |
| Register players and review requests | With separate fixture accounts, open the Portal, submit a placement request and assign it in **LeagueFlow → Requests**. Confirm the roster and request history. For a document tutorial, enable a versioned waiver and complete acknowledgement from the participant account. | `Portal::handle_form_submission`, `Registration_Consent::validate_submission` and `record`, `Join_Request_Service::apply_action` and `add_history`. [Placement and consent guide](../REGISTRATION-AND-PLACEMENTS.md) · [Portal HTTP tests](../../tests/wordpress-portal-http.php) · [Registration tests](../../tests/wordpress-registration.php) |
| Generate and schedule fixtures | Preview round-robin fixtures for one level and generate drafts. Add a venue availability window and schedule a match with a missing time or venue. Verify dates, venues and any deliberately preserved manual values. | `Fixture_Generator::preview` and `generate`, `Field_Availability_Manager::get_available_slots` and `schedule_matches`. [Admin workflow](../ADMIN-WORKFLOW.md) · [Scheduling tests](../../tests/wordpress-scheduling.php) |
| Enter results and review standings | Publish a league match, enter both scores, and check its Finished status and standings row. In a separate knockout example, configure a next fixture, then verify that a finished result advances the winner. | `Match_Status::status_for_score_entry`, `Result_Service::save`, `Standings_Service::get_rows`, `Knockout_Service::synchronize_result`. [Staff guide source](../../includes/class-admin-guide.php) · [Results tests](../../tests/wordpress-results-workflow.php) · [Standings tests](../../tests/wordpress-standings.php) · [Bracket tests](../../tests/wordpress-bracket-sync.php) |
| Add a drop-in and show the calendar | Publish a standalone Calendar Event with time and location. Enable standalone events on a Sports Calendar block and navigate to the event’s date. Open the event and confirm its details. | `Admin::save_calendar_event_meta`, `Renderer::render_match_calendar` and `get_calendar_page`, `Rest_Controller::get_calendar_events`. [Calendar guide](../CALENDAR-REBUILD.md) · [Calendar tests](../../tests/wordpress-calendar.php) |
| Use the Referee desk | Grant referee access to a fixture account. Open a published match and both rosters from the desk. Check that staff can see a saved result and that a referee conflict limits direct publishing. | `Referee::handle_access_change`, `render` and `submit_result`, `Admin_Results::render_page`. [Staff guide source](../../includes/class-admin-guide.php) · [Referee tests](../../tests/wordpress-referee.php) |
| Read the public feeds | As a logged-out visitor, query the public match-events and match-results feeds after publishing a match. Confirm that an unfinished match appears only in the appropriate event query and that final results respect the date filter. | `Public_Matches_API::register_routes` and `get_collection`, `Rest_Controller::get_matches` and `get_bracket`. [Public match API guide](../PUBLIC-MATCH-API.md) · [API tests](../../tests/wordpress-public-api.php) |

The in-product **LeagueFlow → Staff guide** covers the day-to-day actions and is
implemented by `Admin_Guide::register_menu` and `render`. The
[function catalog](FUNCTIONS.md) maps the WordPress entry points and the
[source index](FUNCTION-INDEX.md) lists named PHP and browser functions.

Run `npm test` from the repository root for the existing calendar, consent and
admin browser-logic tests. Use the [CI workflow](../../.github/workflows/release.yml)
for the disposable WordPress suite, including its `leagueflow.test` fixture
requirements.

See the [TourKit admin integration assessment](../../vendor/tourkit/examples/wordpress/ADMIN-INTEGRATION.md)
before adding a tutorial entry to the installed plugin.
