from typing import Any, Dict
from kitty.boss import Boss
from kitty.window import Window


def on_close(boss: Boss, window: Window, data: Dict[str, Any]) -> None:
    # This runs the specified shell script when a window closes
    if window.id == 4:
        boss.call_remote_control(
            window,
            (
                "launch",
                "--type=os-window",
                "--os-window-class=FLOAT",
                "--os-window-title=CLEAN UP",
                "ph-env",
                "cleanup",
            ),
        )
