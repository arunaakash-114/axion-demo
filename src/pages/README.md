# Editing a page

Open the folder with the page name. For example, to change the Downtime page, open `Solutions/Downtime/content.js`. Edit the text inside the quotes and save. Run `npm run dev` from the project root to preview changes.

| What you want to change | Where to edit |
| --- | --- |
| Page data, lists and introductions | `content.js` in the page folder |
| Headings, buttons or layout that are absent from the data file | The matching component, such as `Home/Home.jsx` or `Home/HomeSections.jsx` |
| Extra reading and examples | The page's `feature.js`, `guide.js` or `caseStudy.js` when present |
| Home slides, teams and stories | `Home/content.js` |
| Gallery photos | `Gallery/content.js` |
| Blog articles | `Blogs/posts.js`. Related articles use array positions starting at zero, so append new posts to keep existing links intact. |
| Contact details across the site | `ContactUs/contact.js` |
| Enquiry topics and resource links | `ContactUs/content.js` |
| Calculator sample numbers and input labels | `Solutions/ROICalculator/content.js` |
| Privacy and terms sections | `PrivacyPolicy/content.jsx` and `TermsConditions/content.jsx`. Keep the paragraph and link tags. |
| Page styles | The local CSS file when present. Shared styles include `src/styles/global.css` and `src/components/common/Layout/solutions.css`. |

To add a gallery photo, save the image as `public/photos/ID.jpg` using a unique number for ID. Copy an entry in `Gallery/content.js` and update its id, title and category. The filters come from the categories. Edit `featuredIds` to change the rotating header photos.

## Shared code

| Folder inside `src` | What to edit |
| --- | --- |
| `components/common` | Header, footer, logo, links, page layout and solution cards |
| `components/Guide`, `components/FurtherReading`, `components/Legal` | Layouts used by multiple pages |
| `data` | Lists connecting pages to solutions, guides and extra reading |
| `routes` | Menu links, site map groups and URL handling |
| `styles` | Site-wide styles, including `global.css` |
| `assets/icons` | Mouse cursor images |
| `animations` | Animated graphics, text and pointer effects |
| `hooks` | Motion controls and reduced motion preferences |

`main.jsx` starts React. `App.jsx` chooses the page and displays the shared header and footer.

The seven solution detail pages use `Solutions/SolutionPage.jsx`. Their titles and descriptions also appear in the catalog. The calculator has its own layout and its catalog entry lives in `src/data/catalog.js`.

Keep URLs consistent between `src/App.jsx` and `src/routes/routes.js` or the solution data. The main menu generates URLs from titles. If you rename a page, check the title keys in `src/data/guides.js` and `src/data/reading.js` so the extra sections still appear.

Run `npm run lint` and `npm run build` after editing.
