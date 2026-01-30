# git-mv

Documentation: https://git-scm.com/docs/git-mv

Used to move or rename a file or a directory.

Example:
```
git mv Sum.sql SumFunction.sql
```
[[/.attachments/image-6615ec53-cf80-43eb-95fb-75fe409663cf.png|image.png]]

!! IMPORTANT !!

Do not move or rename files (or directories) any other way, otherwise it is very likely, git will interpret it as the original files (or directories) were deleted and new created, thus the git history will be lost.

[[/.attachments/image-5218da72-cfa8-4ef2-906f-fc991e84e01c.png|image.png]]

# git-clean

Documentation: https://git-scm.com/docs/git-clean

Used to remove untracked (not in the repository) files.

Example:
```
git clean -d -f -x
```